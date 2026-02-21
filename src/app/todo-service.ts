import { Injectable } from '@angular/core';
import { ToDo } from './todo.model';
import { Title } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos: Array<ToDo> = [
    { id: 1, title: "Wake up", description: "", status: false },
    { id: 2, title: "Meditation", description: "Live Healthy", status: false },
    { id: 3, title: "Yoga", description: "Live Healthy", status: false },
    { id: 4, title: "Study", description: "For Exams", status: false },
    { id: 5, title: "Cooking", status: false }
  ]

  getTodos() {
    return this.todos;
  }


  addTask(taskName: string, desc: string) {
    let todo = {
      id: this.todos.length + 1,
      title: taskName,
      description: desc,
      status: false,
    }
    this.todos.push(todo);
  }

  toggleCompletion(id: number) {
    const index = this.todos.findIndex(task => task.id === id)
    this.todos[index].status = !this.todos[index].status
    console.log(this.todos);

  }

  deleteTask(id: number) {
    const index = this.todos.findIndex(task => task.id === id)
    console.log(index);
    this.todos.splice(index, 1);
  }

}
