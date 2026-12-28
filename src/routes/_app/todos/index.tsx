import { createFileRoute, useRouter } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { TodoList } from "#/components/TodoList";
import { TodoPanel } from "#/components/TodoPanel";
import {
	completeTodoFn,
	createTodoFn,
	deleteTodoFn,
	getTodosFn,
} from "#/lib/api";

export const Route = createFileRoute("/_app/todos/")({
	loader: async () => {
		return await getTodosFn();
	},
	component: TodosPage,
});

function TodosPage() {
	const todos = Route.useLoaderData();
	const router = useRouter();

	const [title, setTitle] = useState<string>("");
	const [content, setContent] = useState<string>("");
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [formError, setFormError] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<number | null>(null);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!title.trim() || !content.trim()) {
			setFormError("Title and content are required.");
			return;
		}

		setIsSubmitting(true);
		setFormError(null);
		try {
			await createTodoFn({
				data: {
					title: title.trim(),
					content: content.trim(),
				},
			});
			setTitle("");
			setContent("");
			await router.invalidate();
		} catch (error) {
			setFormError(
				error instanceof Error ? error.message : "Failed to create todo",
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleComplete = async (id: number) => {
		setBusyId(id);
		setActionError(null);
		try {
			await completeTodoFn({ data: id });
			await router.invalidate();
		} catch (error) {
			setActionError(
				error instanceof Error ? error.message : "Failed to update todo",
			);
		} finally {
			setBusyId(null);
		}
	};

	const handleDelete = async (id: number) => {
		setBusyId(id);
		setActionError(null);
		try {
			await deleteTodoFn({ data: id });
			await router.invalidate();
		} catch (error) {
			setActionError(
				error instanceof Error ? error.message : "Failed to delete todo",
			);
		} finally {
			setBusyId(null);
		}
	};

	return (
		<div className="space-y-6">
			<TodoPanel
				title="Create New Todo"
				description="Save a new task directly to SQLite via createServerFn."
			>
				<form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
					{formError ? (
						<p className="rounded-md bg-red-50 p-3 text-xs font-medium text-red-700">
							{formError}
						</p>
					) : null}

					<div>
						<label
							htmlFor="todo-title"
							className="block text-sm font-medium text-slate-700"
						>
							Title
						</label>
						<input
							id="todo-title"
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="e.g. Deploy Assignment 4"
							className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
						/>
					</div>

					<div>
						<label
							htmlFor="todo-content"
							className="block text-sm font-medium text-slate-700"
						>
							Content
						</label>
						<textarea
							id="todo-content"
							rows={3}
							value={content}
							onChange={(e) => setContent(e.target.value)}
							placeholder="Describe what needs to be done..."
							className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
						/>
					</div>

					<button
						type="submit"
						disabled={isSubmitting}
						className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
					>
						{isSubmitting ? "Adding Todo..." : "Add Todo"}
					</button>
				</form>
			</TodoPanel>

			<TodoPanel
				title="All Todos"
				description={`Showing ${todos.length} total task(s).`}
			>
				{actionError ? (
					<div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
						{actionError}
					</div>
				) : null}
				<TodoList
					todos={todos}
					emptyMessage="No todos found. Use the form above to add one."
					onComplete={(id) => void handleComplete(id)}
					onDelete={(id) => void handleDelete(id)}
					busyId={busyId}
				/>
			</TodoPanel>
		</div>
	);
}
