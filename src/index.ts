import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { z } from "zod";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

// Prisma Client
const prisma = new PrismaClient();

// Validation Schema (zod)
const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required"),
});

const updateTodoSchema = z.object({
  title: z.string().optional(),
  completed: z.boolean().optional(),
});

// Routes
// GET /todos
app.get("/todos", async (req: Request, res: Response) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
});

// POST /todos
app.post("/todos", async (req: Request, res: Response) => {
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
    const updateData: any = {};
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
  } catch (error) {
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
  } catch (error) {
    res.status(404).json({ error: "Todo not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
