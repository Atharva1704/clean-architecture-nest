// src/interface/auth.controller.ts
import { Controller, Post, Body, Get, Patch, Param, Delete } from '@nestjs/common';
import { TodoUseCase } from './todo.service';
import { CreateTodoDto, UpdateTodoDto } from 'src/adapters/dtos/todo.dto';
import { Todo } from 'src/domain/entities/todo.entity';

@Controller('todos')
export class TodoController {
    constructor(private readonly todoUseCase: TodoUseCase) {}

    
    @Get()
    async getTodos(): Promise<Todo[]> {
        return await this.todoUseCase.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<Todo | null> {
        return await this.todoUseCase.findOne(id);
    }

    // need a dto for this body
    @Post()
    async createTodo(@Body() body: CreateTodoDto): Promise<Todo> {
        // console.log("Body is:", body)
        return await this.todoUseCase.createTodo(body);
        // return { message };
    }

    @Patch(':id')
    async updateTodo(@Param('id') id: string, @Body() body: UpdateTodoDto): Promise<Todo> {
        const updates = { ...body };

        if (body.dueDate) {
            updates.dueDate = new Date(body.dueDate);
        }
        
        return await this.todoUseCase.updateTodo(id, updates);
    }

    @Patch(':id/toggle')
    async toggleTodo(@Param('id') id: string): Promise<Todo> {
        return await this.todoUseCase.toggleIsDoneTodo(id);
    }

    @Delete(':id')
    async deleteTodo(@Param('id') id: string): Promise<void> {
        return await this.todoUseCase.deleteTodo(id);
    }

    // DELETE /todos/{id}

}
