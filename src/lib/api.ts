import { createServerFn } from "@tanstack/react-start";
import { desc, eq } from "drizzle-orm";
import { db } from "#/db";
import { todosTable } from "#/db/schema";
import type { CreateTodoInput, Todo } from "./types";

// READ: Ambil semua todos (diurutkan dari terbaru)
export const getTodosFn = createServerFn({ method: "GET" }).handler(async () => {
	try {
		return await db.select().from(todosTable).orderBy(desc(todosTable.id));
	} catch (err) {
		const cause =
			err instanceof Error && err.cause instanceof Error
				? err.cause.message
				: String(err instanceof Error ? err.cause ?? err.message : err);
		throw new Error(`DB CAUSE: ${cause}`);
	}
});

// READ: Ambil satu todo berdasarkan ID
export const getTodoByIdFn = createServerFn({ method: "GET" })
	.validator((id: string) => id)
	.handler(async ({ data: id }): Promise<Todo> => {
		const numericId = Number(id);
		if (Number.isNaN(numericId)) {
			throw new Error("Invalid todo ID");
		}

		const [todo] = await db
			.select()
			.from(todosTable)
			.where(eq(todosTable.id, numericId));

		if (!todo) {
			throw new Error("Todo not found");
		}

		return todo;
	});

// CREATE (REQUIRED): Tambah todo baru
export const createTodoFn = createServerFn({ method: "POST" })
	.validator((input: CreateTodoInput) => input)
	.handler(async ({ data }): Promise<Todo> => {
		const title = data.title.trim();
		const content = data.content.trim();

		if (!title || !content) {
			throw new Error("Title and content cannot be empty");
		}

		const [created] = await db
			.insert(todosTable)
			.values({ title, content })
			.returning();

		if (!created) {
			throw new Error("Failed to create todo");
		}

		return created;
	});

// UPDATE (BONUS): Tandai todo selesai
export const completeTodoFn = createServerFn({ method: "POST" })
	.validator((id: number) => id)
	.handler(async ({ data: id }): Promise<Todo> => {
		const [updated] = await db
			.update(todosTable)
			.set({ completed: true })
			.where(eq(todosTable.id, id))
			.returning();

		if (!updated) {
			throw new Error("Todo not found");
		}

		return updated;
	});

// DELETE (BONUS): Hapus todo
export const deleteTodoFn = createServerFn({ method: "POST" })
	.validator((id: number) => id)
	.handler(async ({ data: id }): Promise<Todo> => {
		const [deleted] = await db
			.delete(todosTable)
			.where(eq(todosTable.id, id))
			.returning();

		if (!deleted) {
			throw new Error("Todo not found");
		}

		return deleted;
	});
