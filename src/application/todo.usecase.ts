// src/application/login.usecase.ts
import { Todo } from "src/domain/entities/todo.entity";
import { TodoRepository } from "src/interface/todo.repository";

export async function createNewTodo(id: string, title: string, description: string, priority: string, dueDate: Date): Promise<Todo> {

    const newTodo = new Todo(
        id,                               // id
        title,                            // title
        description,                      // description
        false,                            // isDone (string type as per your code)
        priority,                         // priority
        dueDate,                          // dueDate
        new Date('2025-09-01T10:00:00Z'), // createdAt
        new Date('2025-09-01T10:00:00Z'), // updatedAt
    );

    return newTodo;
    // return fakeTodo;
}

export async function updateTodo(todo: Todo, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>): Promise<Todo> {
    if (updates.title !== undefined) todo.title = updates.title;
    if (updates.description !== undefined) todo.description = updates.description;
    if (updates.priority !== undefined) todo.priority = updates.priority;
    if (updates.dueDate !== undefined) todo.dueDate = updates.dueDate;

    todo.updatedAt = new Date();

    return todo;
}

export async function toggleTodo(todo: Todo): Promise<Todo> {
    todo.isDone = !todo.isDone;
    todo.updatedAt = new Date();
    return todo;
}

export async function deleteTodo(id: string): Promise<void> {
    // Intentionally left blank for now
}

export async function getTodo(id: string): Promise<Todo | null> {
    // Intentionally left blank for now
    return null;
}
