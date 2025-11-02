import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-usuario-screen',
  standalone: true,
  imports: [],

  templateUrl: './registro-usuario-screen.component.html',
  styleUrls: ['./registro-usuario-screen.component.scss'],
})
export class RegistroUsuarioScreenComponent implements OnInit {
  public load: boolean = false;

  public showPassword = false;

  constructor(public router: Router) {}

  ngOnInit(): void {}

  register(): void {
    console.log('Botón de registro presionado');
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  abrirTerminos(event: Event): void {
    event.preventDefault();
    console.log('Abriendo términos y condiciones...');
  }
}
