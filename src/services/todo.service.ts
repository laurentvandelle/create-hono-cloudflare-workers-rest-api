export function getAllUserTodos(userId: string): Promise<string> {
  return Promise.resolve('List Todos of user: ' + userId);
}

export function getAllTodos(): Promise<string> {
  return Promise.resolve('List Todos');
}

export function getTodoById(todoId: string): Promise<string> {
  return Promise.resolve('Get Todo: ' + todoId);
}

export function deleteTodo(todoId: string): Promise<string> {
  return Promise.resolve('Delete Todo: ' + todoId);
}

export function updateTodo(todoId: string): Promise<string> {
  return Promise.resolve('Update Todos: ' + todoId);
}
