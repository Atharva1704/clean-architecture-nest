// src/interface/auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { LoginUseCase } from 'src/application/login.usecase';
import { CreateUserDto } from 'src/adapters/dtos/create-user.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly loginUseCase: LoginUseCase) {}

    // need a dto for this body
    @Post('login')
    async login(@Body() body: CreateUserDto): Promise<{ message: string }> {
        console.log("Body is:", body)
        const message = await this.loginUseCase.execute(body.email, body.password);
        return { message };
    }
}
