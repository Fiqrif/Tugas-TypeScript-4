import { Link } from "@tanstack/react-router";
import type { Todo } from "#/lib/types";

interface TodoItemProps {
	todo: Todo;
	onComplete?: (id: number) => void;
	onDelete?: (id: number) => void;
	isBusy?: boolean;
}

export function TodoItem({
	todo,
	onComplete,
	onDelete,
	isBusy = false,
}: TodoItemProps) {
	const handleCompleteClick = () => {
		if (onComplete && !todo.completed) {
			onComplete(todo.id);
		}
	};

	const handleDeleteClick = () => {
		if (onDelete) {
			onDelete(todo.id);
		}
	};

	return (
		<li className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300">
			<div className="min-w-0 flex-1">
				<div className="flex items-center gap-2">
					<Link
						to="/todos/$todoId"
						params={{ todoId: String(todo.id) }}
						className="truncate font-semibold text-slate-900 hover:text-indigo-600 hover:underline"
					>
						{todo.title}
					</Link>
					<span
						className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
							todo.completed
								? "bg-emerald-100 text-emerald-700"
								: "bg-amber-100 text-amber-700"
						}`}
					>
						{todo.completed ? "Done" : "Open"}
					</span>
				</div>
				<p className="mt-1 truncate text-sm text-slate-600">{todo.content}</p>
			</div>

			<div className="flex shrink-0 items-center gap-2">
				{!todo.completed && onComplete ? (
					<button
						type="button"
						onClick={handleCompleteClick}
						disabled={isBusy}
						className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
					>
						{isBusy ? "..." : "Mark Done"}
					</button>
				) : null}
				{onDelete ? (
					<button
						type="button"
						onClick={handleDeleteClick}
						disabled={isBusy}
						className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
					>
						Delete
					</button>
				) : null}
				<Link
					to="/todos/$todoId"
					params={{ todoId: String(todo.id) }}
					className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
				>
					Detail
				</Link>
			</div>
		</li>
	);
}
