// src/infrastructure/in-memory-todo.repository.ts
import { Injectable } from '@nestjs/common';
import { TodoRepository } from 'src/interface/todo.repository';
import { Todo } from 'src/domain/entities/todo.entity';

@Injectable()
export class InMemoryTodoRepository implements TodoRepository {
    private todos: Todo[] = [];

    async create(todo: Todo): Promise<Todo> {
        this.todos.push(todo);
        return todo;
    }

    async findAll(): Promise<Todo[]> {
        return this.todos;
    }

    async findById(id: string): Promise<Todo | null> {
        return this.todos.find(todo => todo.id === id) || null;
    }

    async update(updatedTodo: Todo): Promise<Todo> {
        const index = this.todos.findIndex(t => t.id === updatedTodo.id);
        if (index === -1) throw new Error('Todo not found');

        this.todos[index] = updatedTodo;
        return updatedTodo;
    }

    async delete(id: string): Promise<void> {
        this.todos = this.todos.filter(todo => todo.id !== id);
    }
}
