"""Maat init v1: create or upgrade the product's .env from .env.example.

Copy this file from maat-ui/tools to scripts/init_env.py in each product; `make init` runs it.

- .env missing: merge the legacy files named in scripts/env-upgrade that exist
  (keeping their values; the first file wins a repeated key), otherwise start from .env.example.
- Keys renamed in scripts/env-upgrade are renamed in place, keeping their values.
- Keys in .env.example missing from .env are appended. A placeholder value is
  replaced by a fresh secret: <hex> (32 random bytes, hex), <base64> (48 bytes),
  <ed25519> (base64 of an Ed25519 private key in PEM, needs openssl).
- An existing value is never changed. The file is written atomically with mode 0600.

scripts/env-upgrade (optional), one rule per line:
    rename OLD_KEY NEW_KEY
    import relative/path/to/legacy.env
"""

import base64
import os
from pathlib import Path
import re
import secrets
import subprocess
import sys
import tempfile

KEY = re.compile(r"^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)=")


def secret(kind):
    if kind == "hex":
        return secrets.token_hex(32)
    if kind == "base64":
        return base64.b64encode(secrets.token_bytes(48)).decode()
    if kind == "ed25519":
        pem = subprocess.run(["openssl", "genpkey", "-algorithm", "ed25519"], capture_output=True, check=True).stdout
        return base64.b64encode(pem).decode()
    raise ValueError(f"unknown placeholder <{kind}>")


def fill(line):
    # Placeholders may be bare or quoted: KEY=<hex> or KEY='<hex>'.
    return re.sub(r"<(hex|base64|ed25519)>", lambda m: secret(m.group(1)), line, count=1)


def keys(lines):
    return {m.group(1) for line in lines if (m := KEY.match(line))}


def rules(root):
    path = root / "scripts" / "env-upgrade"
    renames, imports = {}, []
    if path.exists():
        for raw in path.read_text().splitlines():
            parts = raw.split("#", 1)[0].split()
            if len(parts) == 3 and parts[0] == "rename":
                renames[parts[1]] = parts[2]
            elif len(parts) == 2 and parts[0] == "import":
                imports.append(root / parts[1])
            elif parts:
                sys.exit(f"{path}: cannot read rule {raw!r}")
    return renames, imports


def upgrade(root):
    env, example = root / ".env", root / ".env.example"
    renames, imports = rules(root)
    template = example.read_text().splitlines()
    if env.exists():
        lines, origin = env.read_text().splitlines(), None
    else:
        legacy = [p for p in imports if p.is_file()]
        lines = []
        for path in legacy:  # merged in order; the first file wins a repeated key
            seen = keys(lines)
            lines += [line for line in path.read_text().splitlines() if not ((m := KEY.match(line)) and m.group(1) in seen)]
        if not legacy:
            lines = [fill(line) for line in template]
        origin = ", ".join(str(p.relative_to(root)) for p in legacy) or ".env.example"

    present = keys(lines)
    renamed = []
    for i, line in enumerate(lines):
        m = KEY.match(line)
        if m and m.group(1) in renames and renames[m.group(1)] not in present:
            new = renames[m.group(1)]
            lines[i] = line[: m.start(1)] + new + line[m.end(1):]
            present.add(new)
            renamed.append(f"{m.group(1)} -> {new}")

    missing = [line for line in template if (m := KEY.match(line)) and m.group(1) not in present]
    if missing:
        lines += ["", "# Adicionadas por make init a partir de .env.example"] + [fill(line) for line in missing]

    text = "\n".join(lines) + "\n"
    if env.exists() and text == env.read_text():
        print(".env já está atualizado.")
        return
    with tempfile.NamedTemporaryFile("w", dir=root, prefix=".env-", delete=False) as tmp:
        tmp.write(text)
    os.chmod(tmp.name, 0o600)
    os.replace(tmp.name, env)
    if origin is not None:
        print(f".env criado a partir de {origin}.")
    for change in renamed:
        print(f".env: {change}")
    if missing:
        print(f".env: {len(missing)} variável(is) nova(s) de .env.example")


if __name__ == "__main__":
    upgrade(Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]).resolve())
