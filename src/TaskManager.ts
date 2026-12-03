import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskPriority } from './types.ts';

export class TaskManager {
    private tasks: Task[] = [];
    public addTask(task: CreateTaskDTO): Task {
        const newTask: Task = {
            id: this.tasks.length + 1,
            completed: false,
            title: task.title,
            priority: task.priority,
            description: task.description ?? 'Без описания',
        };

        this.tasks.push(newTask);
        return newTask;
    }

    public updateTask(id: number, update: UpdateTaskDTO): Task | undefined {
        const index = this.tasks.findIndex((elem) => elem.id === id);
        return index !== -1 ? (this.tasks[index] = { ...this.tasks[index]!, ...update }) : undefined;
    }

    public getTasksByPriority(priority: TaskPriority): Task[] {
        return this.tasks.filter((elem) => elem.priority === priority);
    }

    public async fetchTasksAsync(): Promise<Task[]> {
        return [...this.tasks];
    }

}