import { Routes } from '@angular/router';
import { TodoList } from './components/todo-list/todo-list';
import { TodoTemplateDrivenForm } from './components/todo-template-driven-form/todo-template-driven-form';
import { TodoReactiveForm } from './components/todo-reactive-form/todo-reactive-form';
import { UpdateTodo } from './components/update-todo/update-todo';

export const routes: Routes = [
  { path: '', redirectTo: '/todos', pathMatch: 'full' },
  { path: 'todos', component: TodoList },
  { path: 'new', component: TodoTemplateDrivenForm },
  { path: 'signin', component: TodoReactiveForm },
  { path: 'update/:id', component: UpdateTodo }
];
