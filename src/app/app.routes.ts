import { Routes } from '@angular/router';
import { ReactiveForm } from './components/reactive-form/reactive-form';
import { SignalBasic } from './components/signal-basic/signal-basic';
import { Variables } from './components/variables/variables';
import { DataBinding } from './components/data-binding/data-binding';
import { DirectiveExp } from './components/directive-exp/directive-exp';
import { NotFound } from './components/not-found/not-found';
import { ControlFlow } from './components/control-flow/control-flow';
import { TemplateForm } from './components/template-form/template-form';

export const routes: Routes = [
  { path: '', redirectTo: 'variables', pathMatch: 'full' },
  { path: 'variables', component: Variables },
  { path: 'data-bindings', component: DataBinding },
  { path: 'directive', component: DirectiveExp },
  { path: 'control-flow', component: ControlFlow },
  { path: 'template-form', component: TemplateForm },
  { path: 'reactive-form', component: ReactiveForm },
  { path: 'signal-basic', component: SignalBasic },
  { path: '**', component: NotFound },
];
