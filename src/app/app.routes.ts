import { Routes } from '@angular/router';
import path from 'path';
import { LoginScreenComponent } from './views/login-screen/login-screen.component';
import { RegistroUsuarioScreenComponent } from './views/registro-usuario-screen/registro-usuario-screen.component';

export const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginScreenComponent },
      {
        path: 'registro-usuarios-screen',
        component: RegistroUsuarioScreenComponent,
      },
    ],
  },
];
