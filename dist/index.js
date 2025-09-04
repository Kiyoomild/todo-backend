"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware
app.use((0, cors_1.default)({
    origin: "http://localhost:5173"
}));
app.use(express_1.default.json());
// Prisma Client
const prisma = new client_1.PrismaClient();
// Validation Schema (zod)
const createTodoSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, "Title is required"),
});
const updateTodoSchema = zod_1.z.object({
    title: zod_1.z.string().optional(),
    completed: zod_1.z.boolean().optional(),
});
// Routes
// GET /todos
app.get("/todos", async (req, res) => {
    const todos = await prisma.todo.findMany();
    res.json(todos);
});
// POST /todos
app.post("/todos", async (req, res) => {
    const parseResult = createTodoSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.issues });
    }
    const newTodo = await prisma.todo.create({
        data: {
            title: parseResult.data.title,
            completed: false,
        },
    });
    res.status(201).json(newTodo);
});
// PUT /todos/:id
app.put("/todos/:id", async (req, res) => {
    const todoId = parseInt(req.params.id);
    const parseResult = updateTodoSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.issues });
    }
    try {
        const updateData = {};
        if (typeof parseResult.data.title !== "undefined") {
            updateData.title = { set: parseResult.data.title };
        }
        if (typeof parseResult.data.completed !== "undefined") {
            updateData.completed = { set: parseResult.data.completed };
        }
        const updated = await prisma.todo.update({
            where: { id: todoId },
            data: updateData,
        });
        res.json(updated);
    }
    catch (error) {
        res.status(404).json({ error: "Todo not found" });
    }
});
// DELETE /todos/:id
app.delete("/todos/:id", async (req, res) => {
    const todoId = parseInt(req.params.id);
    try {
        const deleted = await prisma.todo.delete({
            where: { id: todoId },
        });
        res.json(deleted);
    }
    catch (error) {
        res.status(404).json({ error: "Todo not found" });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map