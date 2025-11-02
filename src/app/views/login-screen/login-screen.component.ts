import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-screen',
  standalone: true,
  imports: [],
  templateUrl: './login-screen.component.html',
  styleUrl: './login-screen.component.scss',
})
export class LoginScreenComponent implements OnInit {
  public load: boolean = false;

  constructor(public router: Router) {}

  ngOnInit(): void {}

  login(): void {
    console.log('Botón de login presionado');
  }
}
