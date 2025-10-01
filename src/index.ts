import express from "express";

const app = express();
app.use(express.json());

interface User {
    id: number;
    name: string;
    email: string;
}

let users: User[] = [];
let currentId = 1;

app.post("/users", (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }
    const user: User = { id: currentId++, name, email };
    users.push(user);
    res.status(201).json(user);
});

app.post("/users/bulk", (req, res) => {
    const { users: newUsers } = req.body;
    if (!Array.isArray(newUsers)) {
        return res.status(400).json({ error: "Users array required" });
    }
    const createdUsers: User[] = [];
    for (const u of newUsers) {
        if (!u.name || !u.email) {
            return res.status(400).json({ error: "Each user must have name and email" });
        }
        const user: User = { id: currentId++, name: u.name, email: u.email };
        users.push(user);
        createdUsers.push(user);
    }
    res.status(201).json(createdUsers);
});

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
});
