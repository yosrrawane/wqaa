import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from '../../services/todo';
import { Todo } from '../../interfaces/todo';
import { HeadBar } from '../head-bar/head-bar';

@Component({
  selector: 'app-update-todo',
  imports: [CommonModule, FormsModule, HeadBar],
  templateUrl: './update-todo.html',
  styleUrl: './update-todo.css',
})
export class UpdateTodo implements OnInit {
  todo: Todo | null = null;
  todoForm = {
    name: '',
    description: '',
    end_date: '',
    done: false
  };

  constructor(
    private todoService: TodoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.todoService.getTodoById(+id).subscribe({
        next: (todo) => {
          this.todo = todo;
          this.todoForm = {
            name: todo.name,
            description: todo.description,
            end_date: new Date(todo.end_date).toISOString().slice(0, 16),
            done: todo.done
          };
        },
        error: (error) => {
          console.error('Error loading todo:', error);
        }
      });
    }
  }

  onSubmit() {
    if (this.todo) {
      const updatedTodo: Todo = {
        ...this.todo,
        name: this.todoForm.name,
        description: this.todoForm.description,
        end_date: new Date(this.todoForm.end_date),
        done: this.todoForm.done
      };
      
      this.todoService.updateTodo(updatedTodo).subscribe({
        next: () => {
          this.router.navigate(['/todos']);
        },
        error: (error) => {
          console.error('Error updating todo:', error);
          alert('Error updating todo. Please try again.');
        }
      });
    }
  }

  closeModal() {
    this.router.navigate(['/todos']);
  }
}
