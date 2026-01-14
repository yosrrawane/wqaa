import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Todo } from '../interfaces/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private apiUrl = '/api/todos';

  constructor(private http: HttpClient) {}

  getTodos(): Observable<Todo[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(todos => todos.map(todo => ({
        ...todo,
        creation_date: new Date(todo.creation_date),
        end_date: new Date(todo.end_date)
      })))
    );
  }

  getTodoById(id: number): Observable<Todo> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(todo => ({
        ...todo,
        creation_date: new Date(todo.creation_date),
        end_date: new Date(todo.end_date)
      }))
    );
  }

  addTodo(todo: Partial<Todo> | { name: string; description: string; end_date: string }): Observable<Todo> {
    return this.http.post<Todo>(this.apiUrl, todo);
  }

  updateTodo(todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.apiUrl}/${todo.todoId}`, todo);
  }

  deleteTodo(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
