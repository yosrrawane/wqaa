import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthorizationService } from '../../services/authorization';
import { HeadBar } from '../head-bar/head-bar';

@Component({
  selector: 'app-todo-reactive-form',
  imports: [CommonModule, ReactiveFormsModule, HeadBar],
  templateUrl: './todo-reactive-form.html',
  styleUrl: './todo-reactive-form.css',
})
export class TodoReactiveForm implements OnInit {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthorizationService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/todos']);
    }
  }

  onSubmit() {
    this.errorMessage = '';
    
    if (this.loginForm.valid) {
      const { login, password } = this.loginForm.value;
      console.log('Attempting login with:', { login, password: '***' });
      
      this.authService.login(login, password).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this.router.navigate(['/todos']).then(() => {
            // Forcer le rafraîchissement de l'état d'authentification
            window.location.reload();
          });
        },
        error: (error) => {
          console.error('Login error:', error);
          console.error('Error details:', error.error);
          
          if (error.error && error.error.message) {
            this.errorMessage = error.error.message;
          } else if (error.status === 0) {
            this.errorMessage = 'Cannot connect to server. Please make sure the backend is running on port 3000.';
          } else if (error.status === 401) {
            this.errorMessage = 'Invalid credentials. Please try again.';
          } else {
            this.errorMessage = 'An error occurred. Please try again.';
          }
        }
      });
    } else {
      // Marquer tous les champs comme touchés
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }
}
