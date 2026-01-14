import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { AuthorizationService } from '../../services/authorization';

@Component({
  selector: 'app-head-bar',
  imports: [CommonModule],
  templateUrl: './head-bar.html',
  styleUrl: './head-bar.css',
})
export class HeadBar implements OnInit {
  isAuthenticated: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthorizationService
  ) {
    this.checkAuth();
  }

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkAuth();
    });
  }

  checkAuth() {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  navigateToTodos() {
    this.router.navigate(['/todos']);
  }

  navigateToNew() {
    this.router.navigate(['/new']);
  }

  navigateToSignIn() {
    this.router.navigate(['/signin']);
  }

  signOut() {
    this.authService.logout();
    this.isAuthenticated = false;
    this.router.navigate(['/signin']).then(() => {
      // Forcer le rafraîchissement pour mettre à jour l'état
      window.location.reload();
    });
  }
}
