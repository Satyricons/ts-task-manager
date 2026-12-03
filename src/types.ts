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