import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoginUseCase } from './application/login.usecase';
import { AuthController } from './adapters/auth.controller';
import { TodoController } from './adapters/todo.controller';
import { TodoUseCase } from './adapters/todo.service';
import { InMemoryTodoRepository } from './infrastructure/in-memory-todo.repository';
import { TODO_REPOSITORY } from './interface/todo.repository';

@Module({
  imports: [],
  controllers: [AppController, AuthController, TodoController],
  providers: [AppService, LoginUseCase, TodoUseCase, { provide: TODO_REPOSITORY, useClass: InMemoryTodoRepository }],  
})
export class AppModule {}
