# Integrações da família Maat

O Seshat organiza os datasets, o Khnum treina modelos com as releases e o Thoth usa os modelos publicados no chat. Cada produto tem sua própria conta e sessão; nenhum compartilha banco ou login com outro. As integrações usam somente as APIs públicas e credenciais que o usuário cria.

```
Seshat ──chave de leitura──▶ Khnum ──provedor OpenAI──▶ Thoth
   ▲                                                    │
   └──────── avaliação exportada (JSON) ◀───────────────┘ (importada no Khnum)
```

| Origem → destino | Como conecta | Onde está o detalhe |
| --- | --- | --- |
| Seshat → Khnum | O usuário cria uma chave de leitura no Seshat e a salva em **Minhas conexões** do Khnum, que a guarda cifrada. O Khnum lista datasets e releases, lê a prévia e congela o JSONL da release antes de reservar a GPU. Revogar a chave não altera execuções anteriores. | Khnum `CONTRACT.md` e `ARCHITECTURE.md`; Seshat `ARCHITECTURE.md` (API keys and webhooks) |
| Khnum → Thoth | O adaptador aprovado é servido por um endpoint compatível com OpenAI (`GET /models`, `POST /chat/completions`). No Thoth, um provedor compatível com OpenAI aponta para essa URL com o token de consumo e é vinculado ao workspace. **Usar no Thoth** no Khnum abre o Thoth em `THOTH_PUBLIC_URL`. | Khnum `README.md` (Inferência) |
| Thoth → Khnum | A avaliação exportada de uma conversa do Thoth é aberta em **Avaliação no Thoth** no Khnum. | Khnum `README.md` |
| Atalhos no navegador | `SESHAT_PUBLIC_URL` e `THOTH_PUBLIC_URL` no Khnum apontam para as origens acessíveis pelo navegador. | Khnum `README.md` |

Ao mudar um contrato usado por outro produto, mantenha a versão anterior funcionando e atualize a linha correspondente desta tabela no mesmo conjunto de alterações.
