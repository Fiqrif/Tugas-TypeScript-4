import type { Todo } from "#/lib/types";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
	todos: Todo[];
	emptyMessage?: string;
	onComplete?: (id: number) => void;
	onDelete?: (id: number) => void;
	busyId?: number | null;
}

export function TodoList({
	todos,
	emptyMessage = "No todos available.",
	onComplete,
	onDelete,
	busyId = null,
}: TodoListProps) {
	if (todos.length === 0) {
		return (
			<div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
				{emptyMessage}
			</div>
		);
	}

	return (
		<ul className="space-y-3">
			{todos.map((todo) => (
				<TodoItem
					key={todo.id}
					todo={todo}
					onComplete={onComplete}
					onDelete={onDelete}
					isBusy={busyId === todo.id}
				/>
			))}
		</ul>
	);
}
