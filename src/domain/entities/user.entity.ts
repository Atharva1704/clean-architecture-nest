// src/domain/user.entity.ts
export class User {
    constructor(
        public readonly email: string,
        public readonly password: string
    ) {}

    // Example business logic (static for now)
    canLogin(): boolean {
        return true;  // Simplified: always allow login
    }
}
