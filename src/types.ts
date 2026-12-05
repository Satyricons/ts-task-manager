export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
id: number,
title: string,
completed: boolean,
priority: TaskPriority,
description?: string
}

export type CreateTaskDTO = Omit <Task, 'id' | 'completed'>

export type UpdateTaskDTO = Partial <Omit <Task, 'id'>>

export interface ITaskStorage {
    addTask(task: CreateTaskDTO): Task,
    updateTask(id: number, update: UpdateTaskDTO): Task | undefined,
    filterTaskDTO(tasks: Task[], priority?: TaskPriority | ''): Task[],
    fetchTasksAsync(): Promise<Task[]>,
    getCompletedTask(): Task[],
    deleteTask(id: number): Task[]
}
