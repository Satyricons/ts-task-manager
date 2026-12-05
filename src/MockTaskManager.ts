import { AdvancedTaskManager } from "./TaskManager.js";

export class MockTaskManager extends AdvancedTaskManager {
  constructor() {
    super();
    this.tasks = [
      { id: 1, title: '[MOCK] Изучить интерфейсы', completed: true, priority: 'high', description: 'Тестовая задача 1' },
      { id: 2, title: '[MOCK] Написать Mock-класс', completed: false, priority: 'medium', description: 'Тестовая задача 2' },
      { id: 3, title: '[MOCK] Сделать коммит в Git', completed: false, priority: 'low', description: 'Тестовая задача 3' },
    ];
  }
}
