// src/domain/repositories/todo.repository.ts
import { Todo } from "src/domain/entities/todo.entity";

export abstract class TodoRepository {
    abstract create(todo: Todo): Promise<Todo>;
    abstract findAll(): Promise<Todo[]>;
    abstract findById(id: string): Promise<Todo | null>;
    abstract update(todo: Todo): Promise<Todo>;
    abstract delete(id: string): Promise<void>;
}

export const TODO_REPOSITORY = 'TODO_REPOSITORY';  // Injection token
