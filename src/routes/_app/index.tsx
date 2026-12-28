import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { TodoCard } from "#/components/TodoCard";
import { TodoList } from "#/components/TodoList";
import { TodoPanel } from "#/components/TodoPanel";
import { completeTodoFn, deleteTodoFn, getTodosFn } from "#/lib/api";

export const Route = createFileRoute("/_app/")({
	loader: async () => {
		return await getTodosFn();
	},
	errorComponent: ({ error }) => {
		const message = error instanceof Error ? error.message : String(error);
		const stack = error instanceof Error ? error.stack : undefined;

		return (
			<pre style={{ padding: 24, color: "red", whiteSpace: "pre-wrap" }}>
				{message}
				{stack ? `\n\n${stack}` : ""}
			</pre>
		);
	},
	component: DashboardPage,
});

function DashboardPage() {
	const todos = Route.useLoaderData();
	const router = useRouter();
	const [busyId, setBusyId] = useState<number | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const handleComplete = async (id: number) => {
		setBusyId(id);
		setErrorMessage(null);
		try {
			await completeTodoFn({ data: id });
			await router.invalidate();
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Failed to complete todo",
			);
		} finally {
			setBusyId(null);
		}
	};

	const handleDelete = async (id: number) => {
		setBusyId(id);
		setErrorMessage(null);
		try {
			await deleteTodoFn({ data: id });
			await router.invalidate();
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Failed to delete todo",
			);
		} finally {
			setBusyId(null);
		}
	};

	const openCount = todos.filter((todo) => !todo.completed).length;
	const doneCount = todos.filter((todo) => todo.completed).length;
	const recentTodos = todos.slice(0, 3);

	return (
		<div className="space-y-6">
			{errorMessage ? (
				<div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
					{errorMessage}
				</div>
			) : null}

			<TodoPanel
				title="Overview"
				description="Summary of your open and completed tasks."
			>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<TodoCard
						label="Open Todos"
						value={openCount}
						badgeText="In Progress"
						variant="warning"
					/>
					<TodoCard
						label="Done Todos"
						value={doneCount}
						badgeText="Completed"
						variant="success"
					/>
				</div>
			</TodoPanel>

			<TodoPanel
				title="Recent Todos"
				description="Your three most recently created tasks."
			>
				<TodoList
					todos={recentTodos}
					emptyMessage="No todos yet. Create your first todo on the Todos page."
					onComplete={(id) => void handleComplete(id)}
					onDelete={(id) => void handleDelete(id)}
					busyId={busyId}
				/>
				<div className="mt-4 flex justify-end">
					<Link
						to="/todos"
						className="text-sm font-medium text-indigo-600 hover:underline"
					>
						View all todos →
					</Link>
				</div>
			</TodoPanel>
		</div>
	);
}
