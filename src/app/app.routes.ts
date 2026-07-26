import { Routes } from '@angular/router';
import { Variables } from './components/variables/variables';
import { DataBinding } from './components/data-binding/data-binding';
import { DirectiveExp } from './components/directive-exp/directive-exp';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'variables', pathMatch: 'full' },
  { path: 'variables', component: Variables },
  { path: 'data-bindings', component: DataBinding },
  { path: 'directive', component: DirectiveExp },
  { path: '**', component: NotFound },
];
