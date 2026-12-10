# prog1.tri2.ativ2

Atividade de Programação 1 com um servidor HTTP em TypeScript usando Bun.

## Como executar

Com o [Bun](https://bun.sh/) instalado, rode os comandos na raiz do projeto.

```bash
bun install
bun run src/server.ts
```

Abra [localhost:3000/api-debugger](http://localhost:3000/api-debugger) para testar a API. A página já abre com a rota `/test` selecionada. Escolha um método e clique em **Executar** para ver o status HTTP e o corpo da resposta.

## Rotas

| Caminho | Métodos | Resposta |
| --- | --- | --- |
| `/api-debugger` | GET | Página para testar requisições |
| `/test` | GET, POST, PUT, DELETE | JSON com o horário atual em milissegundos desde a época Unix |

Um caminho desconhecido retorna HTTP 404.

O arquivo `src/core.ts` contém um exemplo de lista de tarefas em memória. Execute-o com `bun run src/core.ts`.
