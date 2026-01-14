import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TodoService } from '../../services/todo';
import { Todo } from '../../interfaces/todo';
import { HeadBar } from '../head-bar/head-bar';

@Component({
  selector: 'app-todo-template-driven-form',
  imports: [CommonModule, FormsModule, HeadBar],
  templateUrl: './todo-template-driven-form.html',
  styleUrl: './todo-template-driven-form.css',
})
export class TodoTemplateDrivenForm {
  todo = {
    name: '',
    description: '',
    end_date: ''
  };
  showModal: boolean = true;
  submitted: boolean = false;

  constructor(
    private todoService: TodoService,
    private router: Router
  ) {}

  onSubmit(form: any) {
    this.submitted = true;
    
    if (form.valid) {
      // S'assurer que la date est au bon format
      // datetime-local retourne "YYYY-MM-DDTHH:mm" qu'on peut utiliser directement
      if (!this.todo.end_date) {
        alert('Please enter an end date');
        return;
      }

      // Le format datetime-local est déjà compatible avec new Date()
      const dateTest = new Date(this.todo.end_date);
      if (isNaN(dateTest.getTime())) {
        alert('Please enter a valid date');
        return;
      }

      // Créer un objet avec end_date en string pour l'envoi au backend
      const todoToAdd: { name: string; description: string; end_date: string } = {
        name: this.todo.name.trim(),
        description: this.todo.description.trim(),
        end_date: this.todo.end_date // Envoyer directement la string, le backend la convertira
      };

      console.log('Sending todo to backend:', todoToAdd);

      this.todoService.addTodo(todoToAdd).subscribe({
        next: (response) => {
          console.log('Todo added successfully:', response);
          this.router.navigate(['/todos']);
        },
        error: (error) => {
          console.error('Error adding todo:', error);
          console.error('Error details:', error.error);
          
          let errorMessage = 'Error adding todo. Please try again.';
          
          if (error.error) {
            if (error.error.message) {
              errorMessage = error.error.message;
            } else if (typeof error.error === 'string') {
              errorMessage = error.error;
            }
          } else if (error.status === 0) {
            errorMessage = 'Cannot connect to server. Please make sure the backend is running on port 3000.';
          } else if (error.status === 400) {
            errorMessage = 'Invalid data. Please check all fields.';
          } else if (error.status === 500) {
            errorMessage = 'Server error. Please try again later.';
          }
          
          alert(errorMessage);
        }
      });
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
    }
  }

  closeModal() {
    this.router.navigate(['/todos']);
  }
}
