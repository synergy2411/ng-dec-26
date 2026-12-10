import { Component, inject, OnInit, signal } from '@angular/core';
import { TodoService } from '../todo';
import { ITodo } from '../../../model/todo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {
  readonly todoService = inject(TodoService);
  todoCollection = signal<ITodo[]>([]);

  todoTitle = '';

  ngOnInit(): void {
    this.todoService.fetchAll().subscribe((todos) => {
      this.todoCollection.set(todos);
    });
  }

  onAddTodo() {
    this.todoService.create(this.todoTitle).subscribe((newTodo) => {
      this.todoCollection.update((prevTodos) => {
        this.todoTitle = '';
        return [newTodo, ...this.todoCollection()];
      });
    });
  }
}
