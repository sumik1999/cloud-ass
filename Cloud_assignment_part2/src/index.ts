import { Elysia } from "elysia";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./db/schema";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const db = drizzle(process.env.DATABASE_URL!, { schema });

const row = await db.query.countTable.findFirst();
if (row === undefined) {
  await db.insert(schema.countTable).values({ count: 0 });
}
const app = new Elysia()
  .get("/", async () => {
    const countRow = await db.query.countTable.findFirst();
    await db
      .update(schema.countTable)
      .set({ count: (countRow?.count ?? 0) + 1 });
    return `Hello World! I am Kiran. Count is ${countRow?.count ?? 0}`;
  })
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
