tutorial **completo, passo a passo**, desde abrir o VS Code até ter o servidor Express em TypeScript rodando, usando o fluxo de **desenvolvimento orientado a especificações Markdown + Copilot**. Vou detalhar cada etapa como se você estivesse seguindo na prática.

---

# Tutorial: Criando um servidor Express em TypeScript com desenvolvimento orientado a especificações

-   `src/` → seu código TypeScript que será criado pelo Copilot
-   `main.md` → especificação do que você quer codigicar (Este é o “código” do seu app que o Copilot vai compilar em TypeScript.) Seguira todas as regras que você definiu aqui
-   `prompts/compile.prompt.md` → instruções para o Copilot gerar código desejado (agente)
-   `README.md` → documentação do usuário

### O que você fará depois de inserir os arquivos base com conteúdo:

1. Abrirá `main.md`.
2. Use o comando `#` no VS Code com Copilot.
3. Escolha `compile.prompt.md` como prompt. (aparecerá : #file:compile.prompt.md)
4. Copilot irá gerar `src/index.ts` automaticamente, por exemplo:

o que acontecera:
O arquivo index.ts foi gerado automaticamente a partir da especificação do main.md, conforme instruído no compile.prompt.md. O código está pronto para ser executado com ts-node src/index.ts e segue todas as regras da especificação. Se precisar rodar ou testar, basta executar o comando indicado. Se quiser iterar, basta alterar o main.md e repetir o processo.

---

## 1️⃣ Preparando o ambiente

1. **Abra o VS Code**.
2. Abra o terminal integrado (`Ctrl + ` ou `Terminal → New Terminal`).
3. Crie uma pasta para o projeto e entre nela:

```bash
mkdir my-express-app
cd my-express-app
```

4. Inicialize o `npm`:

```bash
npm init -y
```

5. Instale dependências:

```bash
npm install express
npm install --save-dev typescript ts-node @types/express
```

6. Crie o `tsconfig.json` para configurar o TypeScript:

```json
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "CommonJS",
        "strict": true,
        "esModuleInterop": true,
        "outDir": "./dist"
    },
    "include": ["src"]
}
```

---

## 2️⃣ Estrutura de pastas

No VS Code, organize o projeto assim:

```
my-express-app/
├── .vscode/
│   └── tasks.json
├── prompts/
│   └── compile.prompt.md
├── main.md
├── README.md
├── package.json
├── tsconfig.json
└── src/
```

-   `src/` → código TypeScript que será gerado pelo Copilot
-   `main.md` → especificação em Markdown
-   `prompts/compile.prompt.md` → instruções para o Copilot gerar código
-   `README.md` → documentação do usuário

---

## 3️⃣ Criando README.md

Adicione somnete o conteúdo existe em markdown abaixo:

````markdown
# My Express App

Servidor Express simples para gerenciamento de usuários.

## Usage

```sh
npm install
npm run dev
```
````

### o que criaremos?

Endpoints:

-   `POST /users` → Cria um usuário
-   `POST /users/bulk` → Cria múltiplos usuários

POST /users: Cria um único usuário.

POST /users/bulk: Cria múltiplos usuários.

> O README serve como documentação voltada para o usuário e será referenciado em `main.md`.

---

## 4️⃣ Criando main.md (especificação)

```markdown
# My Express App

AI coding agent specification. User-facing documentation in [README.md](README.md).

## Server

-   Use Express
-   JSON body parsing
-   Listen on port 3000

## Database

-   Use in-memory array `users`
-   Each user has `id`, `name`, `email`

## Endpoints

### POST /users

-   Request body: `{ name: string, email: string }`
-   Validate name and email
-   Add user to `users`
-   Respond with created user, status 201

### POST /users/bulk

-   Request body: `{ users: Array<{name: string, email: string}> }`
-   Validate each user
-   Add each to `users`
-   Respond with array of created users, status 201
```

> Este é o “código” do seu app que o Copilot vai compilar em TypeScript.

---

## 5️⃣ Criando compile.prompt.md

```markdown
---
mode: agent
---

-   Compile [main.md](../main.md) into TypeScript code in src/index.ts
-   Use Express and TypeScript
-   Generate working code that can be run with `ts-node src/index.ts`
-   Avoid asking me to manually build or run the app
```

---

## 6️⃣ Criando tasks.json (opcional, automatiza execução no VS Code)

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Run Dev Server",
            "type": "shell",
            "command": "ts-node src/index.ts",
            "problemMatcher": [],
            "group": "build"
        }
    ]
}
```

> Com isso, você pode rodar o servidor pelo VS Code (`Ctrl+Shift+B` → selecionar `Run Dev Server`).

---

## 7️⃣ Gerando o código TypeScript com Copilot

1. Abra `main.md`.
2. Use o comando `#` no VS Code com Copilot.
3. Escolha `compile.prompt.md` como prompt.
4. Copilot irá gerar `src/index.ts` automaticamente, por exemplo:

```ts
import express from "express"

const app = express()
app.use(express.json())

interface User {
    id: number
    name: string
    email: string
}

let users: User[] = []
let currentId = 1

app.post("/users", (req, res) => {
    const { name, email } = req.body
    if (!name || !email)
        return res.status(400).json({ error: "Name and email required" })
    const user: User = { id: currentId++, name, email }
    users.push(user)
    res.status(201).json(user)
})

app.post("/users/bulk", (req, res) => {
    const { users: newUsers } = req.body
    if (!Array.isArray(newUsers))
        return res.status(400).json({ error: "Users array required" })
    const createdUsers = newUsers.map((u) => {
        if (!u.name || !u.email)
            throw new Error("Each user must have name and email")
        const user: User = { id: currentId++, name: u.name, email: u.email }
        users.push(user)
        return user
    })
    res.status(201).json(createdUsers)
})

app.listen(3000, () => console.log("Server running on http://localhost:3000"))
```

---

## 8️⃣ Rodando o servidor

1. Pelo terminal:

```bash
npx ts-node src/index.ts
```

ou usando a task do VS Code: `Ctrl+Shift+B` → `Run Dev Server`.

2. Teste endpoints com **Postman, Insomnia ou curl**:

-   Criar usuário:

```bash
curl -X POST http://localhost:3001/users \
-H "Content-Type: application/json" \
-d '{"name": "Leonardo", "email": "leo@example.com"}'
```

-   Criar múltiplos usuários:

```bash
curl -X POST http://localhost:3001/users/bulk \
-H "Content-Type: application/json" \
-d '{"users":[{"name":"Alice","email":"alice@example.com"},{"name":"Bob","email":"bob@example.com"}]}'
```

---

## 9️⃣ Iteração com Markdown + Copilot

Sempre que quiser:

1. Abrir `main.md`.
2. Adicionar novos endpoints ou alterar lógica.
3. Invocar `/compile.prompt.md` com Copilot.
4. Testar alterações com `npm run dev`.

> Você nunca edita `index.ts` diretamente — tudo é derivado do `main.md`.

---
