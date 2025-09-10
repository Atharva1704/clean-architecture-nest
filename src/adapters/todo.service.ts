import { Inject, Injectable } from '@nestjs/common';
import { CreateTodoDto } from 'src/adapters/dtos/todo.dto';
import { Todo } from "src/domain/entities/todo.entity";
import { createNewTodo, updateTodo, toggleTodo } from 'src/application/todo.usecase';
import { v4 as uuid } from 'uuid';
import { TodoRepository, TODO_REPOSITORY } from 'src/interface/todo.repository';

@Injectable()
export class TodoUseCase {
    constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

    async createTodo(todoDto: CreateTodoDto): Promise<Todo> {
        const hashedId = uuid();

        const newTodo = await createNewTodo(hashedId, todoDto.title, todoDto.description, todoDto.priority, todoDto.dueDate);   // Pass the fully constructed entity


        return await this.todoRepository.create(newTodo);
    }

    async findAll(): Promise<Todo[]> {
        return await this.todoRepository.findAll();
    }

    async findOne(id: string): Promise<Todo | null> {
        return await this.todoRepository.findById(id);
    }

    async updateTodo(id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>> ): Promise<Todo> {
        const existingTodo = await this.todoRepository.findById(id);

        if (!existingTodo) {
            throw new Error('Todo not found');
        }

        const updatedTodo = await updateTodo(existingTodo, updates);

        return await this.todoRepository.update(updatedTodo);
    }

    async toggleIsDoneTodo(id: string): Promise<Todo> {
        const existingTodo = await this.todoRepository.findById(id);

        if (!existingTodo) {
            throw new Error('Todo not found');
        }

        const toggledTodo = await toggleTodo(existingTodo);

        return await this.todoRepository.update(toggledTodo);
    }

    async deleteTodo(id: string): Promise<void> {
        return await this.todoRepository.delete(id);
    }
}
// export class TodoUseCase {
//     constructor(private readonly todoRepository: TodoRepository) {}

//     async createTodo(todoDto: CreateTodoDto): Promise<Todo> {
//         const hashedId = uuid();

//         const newTodo = await createNewTodo(hashedId, todoDto.title, todoDto.description, todoDto.priority, todoDto.dueDate);   // Pass the fully constructed entity
        
//         return await this.todoRepository.create(newTodo);
//     }


//     // async deleteTodo(todoDto: CreateTodoDto): Promise<Todo> {
//     //     const hashedId = uuid();

//     //     return await createNewTodo(hashedId, todoDto.title, todoDto.description, todoDto.priority, todoDto.dueDate);   // Pass the fully constructed entity
//     // }

//     // async updateTodo(todoDto: CreateTodoDto): Promise<Todo> {
//     //     const hashedId = uuid();

//     //     return await createNewTodo(hashedId, todoDto.title, todoDto.description, todoDto.priority, todoDto.dueDate);   // Pass the fully constructed entity
//     // }
// }
