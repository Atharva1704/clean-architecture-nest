
// Entity: Todo (id, title, description?, isDone, priority, dueDate, createdAt, updatedAt)
// Rules: title length constraints, default values, toggle done, timestamps on change.

export class Todo {
    constructor(
        public readonly id: string,
        public title: string,
        public description: string,
        public isDone: boolean,
        public priority: string,
        public dueDate: Date,
        public createdAt: Date,
        public updatedAt: Date,
    ) {}


    // Example business logic (static for now)
    changeTitle(newTitle: string): void{
        this.title = newTitle;
        this.updatedAt = new Date();
    }
    canLogin(): boolean {
        return true;  // Simplified: always allow login
    }
}
