// import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";

export class CreateTodoDto {
    id: string;
    title: string;
    description: string;
    isDone: string;
    priority: string;
    dueDate: Date;
    createdAt: Date;
    updatedAt: Date
}


export class UpdateTodoDto {
    
    title?: string;

    description?: string;

    priority?: 'low' | 'medium' | 'high';

    dueDate?: Date;
}