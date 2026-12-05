import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskPriority, ITaskStorage } from './types.ts';

export class TaskManager {

    protected tasks: Task[] = [];

    public addTask(task: CreateTaskDTO): Task {
        const taskManager: Task = {
            id: this.tasks.length + 1,
            completed: false,
            title: task.title,
            priority: task.priority,
            description: task.description ?? 'Без описания',
        };

        this.tasks.push(taskManager);
        return taskManager;
    }

    public updateTask(id: number, update: UpdateTaskDTO): Task | undefined {
        const index = this.tasks.findIndex((elem) => elem.id === id);
        return index !== -1 ? (this.tasks[index] = { ...this.tasks[index]!, ...update }) : undefined;
    }

    public filterTaskDTO(tasks: Task[], priority?: TaskPriority | ''): Task[] {
        return !priority ? tasks : tasks.filter(elem => elem.priority === priority)
    }

    public async fetchTasksAsync(): Promise<Task[]> {
        return [...this.tasks];
    }
}

export class AdvancedTaskManager extends TaskManager implements ITaskStorage {

    public getCompletedTask(): Task[] {
        return this.tasks.filter(elem => elem.completed === true)
    }

    public deleteTask(id: number): Task[] {
        const index = this.tasks.findIndex(elem => elem.id === id)
        return index !== -1 ? this.tasks.splice(index, 1) : []
    }
}