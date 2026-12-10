import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ITodo } from '../../model/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';

  fetchAll() {
    return this.httpClient.get<ITodo[]>(`${this.baseUrl}/todos`);
    // .subscribe((todos) => console.log(todos));
  }

  fetch(id: number) {}

  create(todoTitle: string) {
    const todo: ITodo = {
      title: todoTitle,
      status: 'pending',
    };

    return this.httpClient.post<ITodo>(`${this.baseUrl}/todos`, todo, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  delete(id: number) {}
}
