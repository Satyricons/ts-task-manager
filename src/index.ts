import type { Task, TaskDTO } from './types';

const tasks: Task[] = [];

function addTask(task : TaskDTO) : Task {
    const newTask : Task = {
        id: tasks.length,        
        completed: false,
        ...task
    }    
    tasks.push(newTask);
    return newTask;
}


    console.log(tasks)
    addTask({title: 'Задача1', priority: 'low', description: "Спеть"})
    console.log(tasks)
    addTask({id: 2, title: 'Задача2', completed: false, priority: 'high'})
    console.log(tasks)
    
