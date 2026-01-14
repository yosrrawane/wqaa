import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TodoService } from '../../services/todo';
import { Todo } from '../../interfaces/todo';
import { TodoPipe } from '../../pipes/todo-pipe';
import { TodoDirective } from '../../directives/todo';
import { HeadBar } from '../head-bar/head-bar';
import { TodoDetail } from '../todo-detail/todo-detail';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, TodoPipe, TodoDirective, HeadBar, TodoDetail],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList implements OnInit {
  todos: Todo[] = [];
  selectedTodo: Todo | null = null;
  showDetailModal: boolean = false;

  constructor(
    private todoService: TodoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        // Convertir les dates string en Date objects si nécessaire
        this.todos = todos.map(todo => ({
          ...todo,
          creation_date: typeof todo.creation_date === 'string' ? new Date(todo.creation_date) : todo.creation_date,
          end_date: typeof todo.end_date === 'string' ? new Date(todo.end_date) : todo.end_date
        }));
      },
      error: (error) => {
        console.error('Error loading todos:', error);
      }
    });
  }

  formatDate(date: Date | string): string {
    if (!date) return 'N/A';
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('fr-FR', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  isOverdue(endDate: Date | string): boolean {
    if (!endDate) return false;
    const d = typeof endDate === 'string' ? new Date(endDate) : endDate;
    return d < new Date();
  }

  showDetail(todo: Todo) {
    this.selectedTodo = todo;
    this.showDetailModal = true;
  }

  deleteTodo(todo: Todo) {
    if (confirm(`Are you sure you want to delete "${todo.name}"?`)) {
      this.todoService.deleteTodo(todo.todoId).subscribe({
        next: () => {
          this.loadTodos();
        },
        error: (error) => {
          console.error('Error deleting todo:', error);
          alert('Error deleting todo. Please try again.');
        }
      });
    }
  }

  updateTodo(todo: Todo) {
    this.router.navigate(['/update', todo.todoId]);
  }

  navigateToNew() {
    this.router.navigate(['/new']);
  }

  closeDetailModal() {
    this.showDetailModal = false;
    this.selectedTodo = null;
  }

  onTodoUpdated() {
    this.loadTodos();
    this.closeDetailModal();
  }
}
