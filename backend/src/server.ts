import cors from "cors";
import type { Request, Response } from "express";
import express from "express";
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

interface Todo {
    id: number;
    title: string;
}

const todos: Todo[] = [
    { id: 1, title: "Học TypeScript cơ bản" },
    { id: 2, title: "Ghép API backend với frontend" },
];

app.get("/api/todos", (_req: Request, res: Response) => {
    res.json(todos);
});

app.post("/api/todos", (req: Request, res: Response) => {
    const title = String(req.body?.title || "").trim();
    if (!title) {
        return res.status(400).json({ error: "Thiếu title" });
    }
    const newTodo: Todo = { id: Date.now(), title };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});
app.get("/", (_req: Request, res: Response) => {
    res.send("Backend đang chạy. Thử mở /api/todos hoặc mở file frontend/index.html");
});
app.listen(PORT, () => {
    console.log(`Server chạy ở http://localhost:${PORT}`);
});