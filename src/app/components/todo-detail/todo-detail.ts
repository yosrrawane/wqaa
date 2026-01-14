import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-detail',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-detail.html',
  styleUrl: './todo-detail.css',
})
export class TodoDetail {
  @Input() todo!: Todo;
  @Output() todoUpdated = new EventEmitter<void>();

  constructor(private todoService: TodoService) {}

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

  toggleDone() {
    this.todo.done = !this.todo.done;
    this.todoService.updateTodo(this.todo).subscribe({
      next: () => {
        this.todoUpdated.emit();
      },
      error: (error) => {
        console.error('Error updating todo:', error);
        this.todo.done = !this.todo.done; // Revert on error
        alert('Error updating todo. Please try again.');
      }
    });
  }
}
