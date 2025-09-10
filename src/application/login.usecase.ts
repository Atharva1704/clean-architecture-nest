// src/application/login.usecase.ts
import { Injectable } from '@nestjs/common';
import { User } from '../domain/entities/user.entity';

@Injectable()
export class LoginUseCase {
    async execute(email: string, password: string): Promise<string> {
        const user = new User(email, password);

        if (user.canLogin()) {
            return 'Login Allowed';
        }

        throw new Error('Login Denied');
    }
}
