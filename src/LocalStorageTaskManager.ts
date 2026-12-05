import type { CreateTaskDTO, ITaskStorage, Task, UpdateTaskDTO, TaskPriority } from "./types.js";

export class LocalStorageTaskManager implements ITaskStorage {

    private readonly storageKey = 'ts-tasks'

    private saveTasks(tasks: Task[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    }

    private readTasks(): Task[] {
        const raw = localStorage.getItem(this.storageKey);
        return raw ? (JSON.parse(raw) as Task[]) : [];
    }

    public addTask(task: CreateTaskDTO): Task {
        const tasks = this.readTasks()
        const newTask: Task = {
            id: Math.max(0, ...tasks.map((t) => t.id)) + 1,
            completed: false,
            title: task.title,
            priority: task.priority,
            description: task.description ?? 'Без описания',
        };
        this.saveTasks([...tasks, newTask]);
        return newTask;
    }

    public updateTask(id: number, update: UpdateTaskDTO): Task | undefined {
        const tasks = this.readTasks()
        const index = tasks.findIndex((elem) => elem.id === id);

        if (index === -1) {
            return undefined;
        }

        const updateTask = tasks[index] = { ...tasks[index]!, ...update }
        this.saveTasks(tasks)
        return index !== -1 ? updateTask : undefined;
    }

    public filterTaskDTO(tasks: Task[], priority?: TaskPriority | ''): Task[] {
        return !priority ? tasks : tasks.filter(elem => elem.priority === priority)
    }

    public async fetchTasksAsync(): Promise<Task[]> {
        return [...this.readTasks()];
    }

    public getCompletedTask(): Task[] {
        return this.readTasks().filter(elem => elem.completed === true)
    }

    public deleteTask(id: number): Task[] {
        const tasks = this.readTasks();
        const index = tasks.findIndex(elem => elem.id === id)
        if (index === -1) {
            return [];
        }
        const deletedTasks = tasks.splice(index, 1);
        this.saveTasks(tasks);
        return deletedTasks;
    }
}