"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/app.ts
const express_1 = __importDefault(require("express"));
const client_1 = require("@prisma/client");
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
app.use(express_1.default.json());
// ตัวอย่าง route
app.get('/todos', async (req, res) => {
    const todos = await prisma.todo.findMany();
    res.json(todos);
});
exports.default = app; // สำคัญ! ต้อง export app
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
//# sourceMappingURL=app.js.map