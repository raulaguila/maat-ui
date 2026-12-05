# Maat UI

O pacote **@raulaguila/maat-ui** é a biblioteca de componentes da família Maat, formada por Seshat, Thoth e Khnum. A aplicação fornece rotas, ações, permissões e dados. O pacote fornece os controles, sua interação e as medidas de layout.

## Instalar e usar

O pacote público requer React 19, React DOM 19 e Tailwind CSS 4. Escolha a versão em cada frontend:

```sh
pnpm add --save-exact @raulaguila/maat-ui@0.8.0
```

Inclua o `package.json` e o `pnpm-lock.yaml` no mesmo commit.

No CSS global, importe os estilos uma vez:

```css
@import "tailwindcss";
@import "@raulaguila/maat-ui/styles.css";
```

No elemento `html`, informe `data-brand="thoth"`, `"seshat"` ou `"khnum"`. Use a classe `dark` e o atributo opcional `data-density="compact"` para as preferências. As variáveis de tipografia aceitam fontes já carregadas pelo aplicativo. A marca identifica o produto, e as cores de ação e foco são comuns.

```tsx
import { PageHeader, PageBody, FormSections, FormSection, Label, Input } from "@raulaguila/maat-ui";

export function Profile() {
  return <main>
    <PageHeader title="Perfil" />
    <PageBody><FormSections><FormSection title="Identidade">
      <Label htmlFor="name">Nome</Label><Input id="name" />
    </FormSection></FormSections></PageBody>
  </main>;
}
```

Para localizar controles, envolva a aplicação em `FamilyUIProvider` com `labels={{ close, rows, of, previous, next }}`. `familyLabelsPtBR` e `familyLabelsEn` trazem todos os textos da biblioteca, inclusive o glossário de conta ("Login em duas etapas", "Encerrar", "Este dispositivo", "e-mail"…); uma chave omitida cai no português. `locale` define o idioma de datas e números, e `link` recebe o componente de link do produto (o `Link` do Next, por exemplo; `<a>` por padrão). O idioma inicial da biblioteca é português. Para importar um único módulo, use, por exemplo, `@raulaguila/maat-ui/button` ou `@raulaguila/maat-ui/layout`.

## Componentes

`PasswordInput` oferece visibilidade da senha e informa o estado de Caps Lock. `ConfirmDialog` aguarda ações assíncronas, mantém o foco inicial em Cancelar para ações destrutivas e aceita `formatError` para mensagens do produto. `EmptyState` aceita ação opcional e variante compacta. `QueryErrorState` mostra uma mensagem de erro e oferece nova tentativa quando recebe `onRetry`. As aplicações fornecem traduções por `FamilyUIProvider` e decidem quando a operação pode ser repetida.

O Seshat é a referência de apresentação. Quando o Thoth precisa de um controle adicional, ele usa os mesmos tokens, fontes e estados. Entre as extensões estão o seletor pesquisável, os grupos de campos, o painel recolhível e os gráficos. `IconAction` implementa o botão de ícone com nome acessível e tooltip. `PageTabs` mantém as abas endereçáveis pelo fragmento da URL.

Os módulos opcionais `@raulaguila/maat-ui/chart` (Recharts) e `@raulaguila/maat-ui/sonner` (Sonner e next-themes) têm entradas próprias. Instale os respectivos peers no produto que os utiliza.

`AuthLayout` e `AuthCard` (`@raulaguila/maat-ui/auth-card`) formam as telas de entrada, cadastro e recuperação. O produto passa o `wordmark` por altura (36 na faixa do celular, 44 acima do formulário), os `controls` de tema e idioma e o `panel` com marca, chamada e texto da coluna do desktop. `describeDevice` (`@raulaguila/maat-ui/device`) dá um nome curto ao User-Agent das sessões. `deleteWithUndo` (`@raulaguila/maat-ui/sonner`) apaga depois de um aviso com Desfazer; a tabela some na hora e `onSettled` roda ao fim. A paginação usa `[10, 25, 50, 100]` por padrão.

`ApplicationShell`, disponível em `@raulaguila/maat-ui/layout`, organiza a navegação lateral, o cabeçalho e a região principal rolável. Passe `sidebar` (incluindo o drawer), `header`, `skipLabel` traduzido e o conteúdo como filho. A biblioteca define margens, alturas e link de salto para o conteúdo nas três plataformas. O produto continua responsável por rotas, permissões e estado da navegação.

Botões, campos, seleção, checkbox, switch, badges, avatares, abas, cartões, tabelas, paginação, menus, diálogos, painéis, tooltips e skeletons compartilham tamanhos e estados. `Sidebar`, `SidebarBody` e `SidebarFooter` mantêm um centro rolável e o rodapé na base. A aplicação fornece a marca e os itens do menu. `ManagementGroup` e `ManagementRow` agrupam itens com um título acessível. Use o contêiner `family-management` e as áreas `family-open`, `family-roles`, `family-stats` e `family-actions` para reorganizar as linhas pela largura disponível.

### Peças compartilhadas (0.6.0)

Os textos vêm de `FamilyUIProvider`; as props de rótulo, quando existem, têm precedência. Componentes com dados recebem tudo por props e callbacks.

- `StatusBadge` (`/status-badge`): pílula com ponto e tom `success`, `warn`, `danger`, `muted` ou `info`. `<StatusBadge tone="success">Ativo</StatusBadge>`
- `ListSkeleton` (`/skeleton`): linhas de espera de uma lista. `<ListSkeleton rows={3} />`
- `FormError` (`/form-error`): caixa vermelha com `role="alert"` no topo do formulário; vazio não desenha nada. `<FormError>{erro}</FormError>`
- `SaveBar` (`/save-bar`): barra fixa de Salvar/Descartar enquanto `dirty`; `submit`, `footer`, `error` e `canSave` opcionais. `<SaveBar dirty={sujo} saving={salvando} onSave={salvar} onDiscard={descartar} />`
- `SelectionBar` (`/selection-bar`): contagem e ações em lote enquanto há linhas marcadas. `<SelectionBar count={n} onClear={limpar}><Button variant="destructive">Excluir</Button></SelectionBar>`
- `SortHead` (`/sort-head`): cabeçalho ordenável com `aria-sort`; coluna nova começa crescente, datas (`*_at`) da mais nova. `<SortHead field="name" label="Nome" sort={sort} order={order} onSort={ordenar} />`
- `NotFoundScreen` e `ErrorScreen` (`/error-screens`): telas de 404 e de erro com "Tentar de novo" e "Ir para o início". `export default (p) => <ErrorScreen {...p} />`
- `AccountMenu` (`/account-menu`): nome e e-mail, Perfil, Atalhos (com `onShortcuts`), separador e Sair. `<AccountMenu name={u.name} email={u.email} avatar={url} profileHref="/profile" onLogout={sair} />`
- `NotificationBell` (`/notification-bell`): link com o número de não lidas no nome acessível; o selo é decorativo. `<NotificationBell count={n} href="/notifications" />`
- `ThemeToggle` (`/theme-toggle`, requer next-themes, fora da entrada raiz): alterna claro e escuro; aplica o tema na hora e depois chama `onToggle`, para salvar na conta. `<ThemeToggle />`
- `Breadcrumb` (`/breadcrumb`): trilha "Caminho da página"; `scope` em negrito, a página atual e os ancestrais distantes somem no celular. `<Breadcrumb items={[{ label: "Workspaces", href: "/workspaces" }, { label: ws, href: base, scope: true }, { label: "Arquivos" }]} />`
- `useDebounced`, `useDiscardChanges` e `useHashToken` (`/hooks`): valor depois de parar de mudar; proteção de alterações não salvas (fechar aba sempre; com `onOpenChange` devolve `requestClose` e `discardDialog` para diálogos, sem ele confirma cliques em links); token de `#token=` (ou `?token=` antigo) retirado da barra de endereço. `const { token, setToken, read } = useHashToken()`
- `formatDateTime`, `relativeTime`, `formatBytes` e `formatDuration` (`/format`): funções puras com Intl; `relativeTime` usa semanas e diz "agora" abaixo de um minuto, `formatDateTime(d, locale, { long: true })` mostra segundos e fuso (auditoria). `relativeTime(iso, locale)`
- `Button` com `loading`: spinner antes do rótulo, desabilitado e `aria-busy`. `<Button loading={salvando}>Salvar</Button>`
- `FormField floating` posiciona o rótulo de um `Input` ou `PasswordInput` na borda ao focar ou preencher, inclusive com autofill. Use um único controle com o `autoComplete` apropriado.
- `FormField` com `error`: substitui a descrição, `role="alert"`, e marca o controle com `aria-invalid` e `aria-describedby`. `<FormField id="email" label="E-mail" error={erro}><Input id="email" /></FormField>`
- `PasswordStrength` e `passwordScore` (`/password-strength`): medidor de quatro barras (0 a 4). `<PasswordStrength password={senha} />`
- `SessionsTable` (`/sessions-table`, requer sonner, fora da entrada raiz): dispositivo, IP, último acesso relativo (absoluto no `title`), "Este dispositivo", "Encerrar" por linha (toast em falha) e "Encerrar as outras" com confirmação. `<SessionsTable items={s} onRevoke={encerrar} onRevokeOthers={encerrarOutras} />`
- `prePaintScript` (`/pre-paint`): script do `<head>` que aplica a sidebar recolhida e a densidade salvas antes da pintura. `<script dangerouslySetInnerHTML={{ __html: prePaintScript({ uiKey: "ui", densityKey: "density" }) }} />`

## Desenvolver e distribuir

1. Execute `pnpm install --frozen-lockfile`, `pnpm test` e `pnpm catalog`. O catálogo permite alternar os três produtos, tema e densidade e testar os componentes. `pnpm catalog:build` gera a versão estática.
2. Altere a versão seguindo SemVer. Uma remoção de componente, prop ou token público requer versão principal. Documente mudanças visuais que os consumidores devam conferir.
3. No npm, configure o publicador confiável GitHub Actions para o repositório `raulaguila/maat-ui` e o workflow `publish.yml`.
4. Faça commit da versão e envie a tag correspondente, por exemplo `v0.2.2`. O workflow de publicação verifica a versão da tag, executa os testes, compila o catálogo e publica o pacote no npm público e testa a instalação anônima.

As referências de validação são Perfil, Workspaces/Datasets e a sidebar, com mouse e teclado no desktop e alvos de 44 px no toque.

As integrações entre os produtos estão em [INTEGRATIONS.md](INTEGRATIONS.md).

## Contrato de comandos Make

O [contrato da família](tools/check_make_contract.py) define os alvos comuns e os perfis `backend`, `frontend` e `worker` (treino de IA). Cada plataforma mantém uma cópia deste arquivo em `.github/scripts/`. Ao mudar a lista, copie o arquivo para os repositórios do backend e do frontend do Thoth, do Seshat e do Khnum no mesmo conjunto de alterações. A CI de cada repositório verifica seu próprio checkout com Python 3 e GNU Make, sem acessar os outros repositórios.

Para verificar um componente localmente, execute, por exemplo, `python3 tools/check_make_contract.py frontend ../dataset/frontend` a partir deste repositório. O verificador lê as regras resolvidas pelo Make e aceita aliases que levem a uma receita. A execução das suítes e dos builds continua nos jobs de cada componente.

### Lint Go

O [`tools/golangci.yml`](tools/golangci.yml) é a base de lint dos backends (golangci-lint v2.15.0). Cada backend mantém uma cópia como `.golangci.yml` e acrescenta regras próprias só nos pontos marcados com `product`. Um limite acima da base leva um comentário `shortcut:` com o plano para baixá-lo.

### Testes de integração

Os testes que usam PostgreSQL sobem o próprio banco com testcontainers, igual na máquina e na CI (o runner do GitHub tem Docker). No Seshat e no Khnum, `internal/testpg` sobe um contêiner por binário de teste, migra um banco template com golang-migrate v4.19.1 (a mesma versão do CLI) e entrega a cada teste um banco novo copiado dele. Nenhuma variável de ambiente é necessária.

### Estrutura e operação (v4)

O Thoth é a implementação de referência das imagens (modelo bin/code); Seshat e Khnum seguem o mesmo modelo. O Thoth segue o mesmo modelo em dois repositórios até virar monorepo: o repositório do backend faz o papel da raiz, e o do frontend tem só o serviço `web`, ligado à rede do backend.

```
Makefile              alvos da família; inclui deploy/*.mk
config/env.sh         make init: gera o .env da raiz com todas as variáveis comentadas e segredos novos; completa um .env existente sem alterar valores
.env                  gerado por make init, fora do git, modo 0600
deploy/help.mk        make help a partir dos comentários "## descrição"
deploy/compose.mk     variável COMPOSE e perfis
deploy/migrations.mk  migrate-* com a CLI golang-migrate v4.19.1 no host (sem serviço migrate no compose); a URL vem do .env
deploy/component.mk   alvos de operação de um componente delegados à raiz
deploy/docker/compose.yml           serviços da aplicação; inclui services.compose.yml
deploy/docker/services.compose.yml  infraestrutura (banco e extras), rede e volumes; make compose-services
deploy/docker/<serviço>/bin.Dockerfile   copia o binário compilado no host (make build)
deploy/docker/<serviço>/code.Dockerfile  compila dentro do Docker
deploy/docker/compose.<extra>.yml   sobreposições opcionais (gpu, seshat-local...)
deploy/docker/backup/               imagem e script do serviço backup
backend/  frontend/  worker/   cada componente com Makefile próprio
backend/deploy/db/migrations/  migrações SQL
```

| Área | Padrão |
| --- | --- |
| Configuração | Um único `.env` na raiz para a stack inteira, fora do git, modo 0600. `make init` roda `config/env.sh`, que traz o modelo completo (variáveis, comentários e valores padrão) e gera os segredos com `openssl`; num `.env` existente só acrescenta as variáveis que faltam, sem alterar valores. Compose e Make leem esse arquivo. Os programas leem variáveis de ambiente; em desenvolvimento local podem carregar o `.env` da raiz, sem sobrescrever o que já está no ambiente. |
| Nomes de variáveis | `SYS_VERSION`, `SYS_ENVIRONMENT` (`development` ou `production`), `TZ`, `LOG_LEVEL`, `LOG_FORMAT`; `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` e `POSTGRES_<PAPEL>_PASSWORD` para logins dedicados; `API_PORT`, `WEB_PORT`, `PUBLIC_URL` (origem do produto vista pelo navegador); `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`. Um programa que recebe uma URL de conexão a monta no `deploy/docker/compose.yml` a partir dessas variáveis. |
| Compose | Projeto `name:` igual ao produto (`seshat`, `thoth`, `khnum`). Serviços `db`, `api`, `mailer`, `worker`, `web`, `backup` e os extras do produto. `container_name` e imagem `<produto>_<serviço>`; rede `<produto>_network` com nome fixo para integrações locais. Volumes com `name:` fixo; volumes de dados existentes mantêm o nome que já têm. |
| Imagens | Dois Dockerfiles por serviço em `deploy/docker/<serviço>/`. `bin.Dockerfile` (padrão) copia o binário Go ou o `.next/standalone` gerados por `make build` no host: rápido, reaproveita o cache local. `code.Dockerfile` compila dentro do Docker, para CI ou máquina sem Go/Node: `make compose-build base=code`. Imagens sem binário (backup, worker Python) têm um único `Dockerfile`. Todo `apk add`, em todo estágio, vem precedido de `sed -i 's\|https://dl-cdn.alpinelinux.org\|http://dl-cdn.alpinelinux.org\|g' /etc/apk/repositories` (rede corporativa); o runtime instala `bash tzdata dumb-init` e roda como usuário não root. |
| Make | A raiz tem `init`, `check`, `test`, `build`, `lint`, `compose-up`, `compose-build`, `compose-down`, `compose-log`, `compose-exec`, `compose-ps`, `compose-services` (só a infraestrutura), `build` (binários Go e `pnpm build`), `base=bin\|code` em `compose-build`, `deploy` (backup verificado, migrações, reconstrução), `migrate-*`, `backup-now`, `backup-verify`, `verify-restore`, `db-restore`. Os componentes têm `install`, `dev`, `format`, `lint`, `test`, `check`, `build` e delegam os alvos de operação à raiz com `service=` do componente. Descrições em português, no formato `alvo: ## descrição`. |
| Versão | `SYS_VERSION` vem do `.env`; `BUILD_REVISION` é calculado por `scripts/revision.py` e entra nas imagens. |

### Contrato operacional v2

| Área | Critério verificável |
| --- | --- |
| Recuperação | `make db-restore` restaura em destino novo e recusa destino existente. `make verify-restore` verifica uma restauração isolada. O ensaio de cada produto deve comprovar que os dados de origem permanecem íntegros; no Khnum, deve incluir os adaptadores. Uma eventual substituição do banco ativo tem comando próprio e exige escolha explícita. |
| Saúde | `GET /livez` indica que o processo atende. `GET /readyz` retorna 200 quando a aplicação pode atender e 503 quando perde a dependência obrigatória. Os healthchecks de prontidão usam essa segunda rota. Probes legados preservam seu significado. |
| CI do backend | O pipeline verifica compilação, testes de integração com o banco, lint e análise de vulnerabilidades Go com versões de ferramentas fixadas. |
| Regressão visual | A CI de cada frontend compara imagens de referência do perfil, sidebar e lista principal, no desktop e no celular. Também verifica largura e centralização do card de login. |
| Erros HTTP | O status vem no HTTP. O corpo público tem `code` textual estável, `message` legível e, quando disponíveis, `field` e `details`. Clientes do Thoth podem solicitar esse formato com `X-Maat-Error-Format: 1`; a resposta padrão da v1 preserva o tipo numérico de `code`. Os códigos seguem a lista abaixo. |
| Autenticação | As APIs publicam operações de conta em `/v1/auth/*`, incluindo login e refresh. Endereços públicos e contratos anteriores continuam funcionando. A sessão de cada plataforma permanece independente. |
| OpenAPI | `GET /openapi.yaml` fornece OpenAPI 3 sem credenciais; os formatos e endereços de documentação já utilizados continuam disponíveis. A CI do produto valida a geração do documento. |

### Códigos de erro

O `code` usa `UPPER_SNAKE`. Para cada status, o código base é:

| Status | `code` |
| --- | --- |
| 400 | `INVALID_INPUT` |
| 401 | `UNAUTHORIZED` |
| 403 | `FORBIDDEN` |
| 404 | `NOT_FOUND` |
| 409 | `CONFLICT` |
| 413 | `PAYLOAD_TOO_LARGE` |
| 422 | `UNPROCESSABLE_ENTITY` |
| 429 | `RATE_LIMITED` (com `Retry-After`) |
| 500 | `INTERNAL_ERROR` |
| 502 | `DEPENDENCY_UNAVAILABLE` |
| 503 | `UNAVAILABLE` |
| 504 | `TIMEOUT` |

Um produto pode usar um código mais específico com o mesmo status, também em `UPPER_SNAKE` (por exemplo `MFA_REQUIRED`, `SLUG_TAKEN`). Os clientes tratam um código desconhecido pelo status.

O verificador Make confirma os alvos disponíveis. Cada plataforma mantém uma cópia do [smoke HTTP somente leitura](tools/check_http_contract.py) em `.github/scripts/` e a CI o executa contra a API iniciada, com o banco disponível e depois parado (`--expect-ready 503`). Ao mudar o script, copie-o para os três produtos no mesmo conjunto de alterações. Localmente, informe o endereço da API e o produto (`thoth`, `seshat` ou `khnum`).

```sh
python3 tools/check_http_contract.py khnum http://127.0.0.1:8090
```

Para o cenário de banco indisponível, use uma instalação de teste isolada. Com a falha já simulada, acrescente `--expect-ready 503`. O smoke verifica o processo, a prontidão, o erro de uma consulta de perfil sem autenticação e a versão publicada do OpenAPI. A simulação de falha e os testes autenticados ficam com a suíte do produto.

### Convenções de backend para código novo

Valem para endpoints, tabelas e jobs novos. Os contratos v1 existentes continuam como estão.

| Área | Padrão |
| --- | --- |
| Listas | Lista por cursor responde `{items, next_cursor}`; `next_cursor` é `null` na última página. Lista paginada responde `{items, pagination: {page, limit, total_items, total_pages}}`. |
| Correlação | Toda resposta traz `X-Request-ID`. Um id recebido só é reaproveitado quando vem de proxy confiável; o id vai para os logs da requisição. |
| Logs | `log/slog` em JSON, com `request_id` quando houver requisição. Nunca registra query string, token ou senha. |
| Acesso a dados | `pgx/v5` com SQL escrito à mão; cada consulta lê só as colunas e linhas que o chamador usa. Migrações com golang-migrate v4.19.1 em `deploy/db/migrations`. |
| Esquemas | Tabelas novas ficam em `auth` (identidade e sessão), `app` (domínio) ou `sys` (jobs, outbox, auditoria). |
| Tempo | Colunas `timestamptz` em UTC; a API envia RFC 3339 e o frontend exibe no fuso do usuário. |
| Idempotência | POST caro ou assíncrono aceita `Idempotency-Key`; a mesma chave com o mesmo corpo devolve a primeira resposta. |

### Convenções de frontend

| Área | Padrão |
| --- | --- |
| Dados | `@tanstack/react-query`; falhas de carga usam o estado de erro e o skeleton da família, e ações mostram o resultado com `sonner`. |
| Tipos da API | `pnpm gen:api` gera `src/lib/api/schema.d.ts` com `openapi-typescript` a partir do OpenAPI do backend. Tipos novos vêm do schema; os escritos à mão migram quando forem alterados. Nos monorepos, a CI falha quando o arquivo gerado diverge. |
| Idiomas | Catálogo em `src/lib/i18n/messages.ts` (`pt-BR` é a fonte, `en-US` tem as mesmas chaves). `make check-i18n` roda o teste vitest de paridade de chaves. |
| Rotas | Recursos de um usuário ficam em `[username]/[slug]`. Abas de página usam `PageTabs`. |
| Código | Alias `@/` para `src/`; ESLint com `core-web-vitals` e `typescript` do `eslint-config-next`; `app/error.tsx` em cada aplicação. |


Nos formulários, use `<FormField floating="select" label="Idioma">` diretamente ao redor do `SelectTrigger`, do `DropdownSelectTrigger`, do `SearchableChoice` ou do `select` nativo de escolha única. O campo associa o rótulo ao controle e mantém a ajuda e o erro acessíveis. No seletor nativo, `<option value="">Selecione</option>` representa o estado vazio. Para exibir uma escolha explícita como “Nenhum” mesmo quando seu valor é a string vazia, marque essa opção com `data-value-label`.

Para textos de várias linhas com rótulo curto, use `<FormField floating="textarea" label="Observações"><Textarea rows={3} /></FormField>`. O rótulo vazio começa na primeira linha. Mantenha perguntas longas acima do controle. A altura máxima padrão é o menor valor entre 16 rem e 35% da altura visível da tela, com rolagem interna.
