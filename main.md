# My Express App

Especificação para agente de codificação em IA. A documentação voltada para o usuário está em [README.md](README.md).

## Servidor

-   Use Express
-   Habilite parsing de JSON (app.use(express.json()))
-   Escute na porta 3001

## Banco de dados

-   Use um array em memória chamado `users`
-   Cada usuário possui os campos:
    -   `id` (number)
    -   `name` (string)
    -   `email` (string)

## Endpoints

### POST /users

-   O corpo da requisição deve conter:
    -   `name` (string)
    -   `email` (string)
-   Validar que `name` e `email` existam
-   Adicionar o usuário ao array `users`
-   Gerar um `id` único incremental
-   Retornar o usuário criado com status HTTP 201

### POST /users/bulk

-   O corpo da requisição deve conter:
    -   `users`: array de objetos com `name` e `email`
-   Validar cada usuário
-   Adicionar cada usuário válido ao array `users`
-   Gerar um `id` único incremental para cada usuário
-   Retornar o array de usuários criados com status HTTP 201
