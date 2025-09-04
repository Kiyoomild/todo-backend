// src/app.ts
import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// ตัวอย่าง route
app.get('/todos', async (req, res) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
});

export default app; // สำคัญ! ต้อง export app


/*import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const todos = await prisma.todo.findMany();
  console.log(todos);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
*/
