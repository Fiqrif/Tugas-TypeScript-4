export interface Todo {
	id: number;
	title: string;
	content: string;
	completed: boolean;
}

export interface ApiResponse<T> {
	message: string;
	data: T;
}

export interface CreateTodoInput {
	title: string;
	content: string;
}
