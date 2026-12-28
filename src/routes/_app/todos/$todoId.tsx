import {
	createFileRoute,
	Link,
	useNavigate,
	useRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import { TodoCard } from "#/components/TodoCard";
import { TodoPanel } from "#/components/TodoPanel";
import { completeTodoFn, deleteTodoFn, getTodoByIdFn } from "#/lib/api";

export const Route = createFileRoute("/_app/todos/$todoId")({
	loader: async ({ params }) => {
		return await getTodoByIdFn({ data: params.todoId });
	},
	component: TodoDetailPage,
});

function TodoDetailPage() {
	const todo = Route.useLoaderData();
	const router = useRouter();
	const navigate = useNavigate();
	const [isBusy, setIsBusy] = useState<boolean>(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const handleComplete = async () => {
		if (todo.completed) return;
		setIsBusy(true);
		setErrorMessage(null);
		try {
			await completeTodoFn({ data: todo.id });
			await router.invalidate();
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Failed to complete todo",
			);
		} finally {
			setIsBusy(false);
		}
	};

	const handleDelete = async () => {
		setIsBusy(true);
		setErrorMessage(null);
		try {
			await deleteTodoFn({ data: todo.id });
			await navigate({ to: "/todos" });
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Failed to delete todo",
			);
			setIsBusy(false);
		}
	};

	return (
		<div className="space-y-4">
			<div>
				<Link
					to="/todos"
					className="inline-flex items-center text-sm font-medium text-indigo-600 hover:underline"
				>
					← Back to Todos
				</Link>
			</div>

			<TodoPanel title={`Todo #${todo.id}`}>
				{errorMessage ? (
					<div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
						{errorMessage}
					</div>
				) : null}

				<div className="space-y-6">
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<TodoCard label="Todo ID" value={`#${todo.id}`} />
						<TodoCard
							label="Status"
							value={todo.completed ? "Done" : "Open"}
							badgeText={todo.completed ? "Completed" : "Pending"}
							variant={todo.completed ? "success" : "warning"}
						/>
					</div>

					<div className="rounded-lg border border-slate-200 p-4">
						<h3 className="text-xl font-bold text-slate-900">{todo.title}</h3>
						<p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
							{todo.content}
						</p>
					</div>

					<div className="flex items-center gap-3">
						{!todo.completed ? (
							<button
								type="button"
								onClick={() => void handleComplete()}
								disabled={isBusy}
								className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
							>
								{isBusy ? "Saving..." : "Mark as Done"}
							</button>
						) : null}
						<button
							type="button"
							onClick={() => void handleDelete()}
							disabled={isBusy}
							className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
						>
							Delete Todo
						</button>
					</div>
				</div>
			</TodoPanel>
		</div>
	);
}
