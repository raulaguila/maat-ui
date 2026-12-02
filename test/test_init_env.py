"""Regression tests for the shared .env generator."""

import os
import stat
import tempfile
import unittest
from pathlib import Path

from tools.init_env import upgrade


def product(tmp, example, upgrade_rules=""):
    root = Path(tmp)
    (root / "scripts").mkdir()
    (root / ".env.example").write_text(example)
    if upgrade_rules:
        (root / "scripts" / "env-upgrade").write_text(upgrade_rules)
    return root


class InitEnvTests(unittest.TestCase):
    def test_new_env_fills_placeholders_privately(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = product(tmp, "# Banco\nPOSTGRES_PASSWORD=<hex>\nJWT='<base64>'\nAPI_PORT=8080\n")
            upgrade(root)
            env = (root / ".env").read_text()
            self.assertRegex(env, r"POSTGRES_PASSWORD=[0-9a-f]{64}\n")
            self.assertRegex(env, r"JWT='[A-Za-z0-9+/]{64}'\n")
            self.assertIn("# Banco\n", env)
            self.assertEqual(stat.S_IMODE(os.stat(root / ".env").st_mode), 0o600)

    def test_upgrade_keeps_values_renames_and_appends(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = product(tmp, "POSTGRES_DB=app\nPOSTGRES_PASSWORD=<hex>\nTOKEN=<hex>\n",
                           "rename POSTGRES_BASE POSTGRES_DB\nimport backend/config/.env\nimport frontend/config/.env\n")
            (root / "backend" / "config").mkdir(parents=True)
            (root / "backend" / "config" / ".env").write_text("POSTGRES_BASE='old' # nome\nPOSTGRES_PASSWORD=keep\n")
            (root / "frontend" / "config").mkdir(parents=True)
            (root / "frontend" / "config" / ".env").write_text("POSTGRES_PASSWORD=other\nSESSION=web\n")
            upgrade(root)
            env = (root / ".env").read_text()
            self.assertIn("SESSION=web\n", env)
            self.assertNotIn("other", env)
            self.assertIn("POSTGRES_DB='old' # nome\n", env)
            self.assertIn("POSTGRES_PASSWORD=keep\n", env)
            self.assertRegex(env, r"TOKEN=[0-9a-f]{64}\n")
            self.assertNotIn("POSTGRES_BASE", env)
            before = env
            upgrade(root)
            self.assertEqual((root / ".env").read_text(), before)


if __name__ == "__main__":
    unittest.main()
