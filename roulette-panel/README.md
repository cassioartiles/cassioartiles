# Painel Roleta Brasileira

Painel somente de leitura para resultados da mesa Roleta Brasileira da Pragmatic Play. Não realiza apostas.

## Como publicar

1. Importe este repositório no Vercel e defina a pasta raiz do projeto como `roulette-panel`.
2. Em Project Settings → Environment Variables, crie `LYNX_API_KEY` com a chave gerada no painel da LynxMetrics para a API Roleta Brasileira.
3. Faça o deploy. A chave fica no servidor e não deve ser colocada no HTML, no GitHub ou enviada pelo chat.

## Rotas usadas

- `/api/latest`: último giro.
- `/api/results?limit=60`: histórico recente.

A chave é enviada somente no cabeçalho `x-api-key` ao servidor da LynxMetrics. O navegador chama apenas as rotas deste projeto.

## Limitações

Os dados e estatísticas descrevem resultados passados. Roleta é aleatória e não é possível inferir o próximo giro a partir de frequências ou sequências. O painel não faz apostas automáticas.

Documentação: https://lynxmetrics.com/docs/roleta-brasileira
