import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  abaAtiva: 'login' | 'cadastro' = 'login';

  email: string = '';
  senha: string = '';
  confirmarSenha: string = '';
  erro: string = '';
  carregando: boolean = false;

  trocarAba(aba: 'login' | 'cadastro') {
    this.abaAtiva = aba;
    this.erro = '';
    this.email = '';
    this.senha = '';
    this.confirmarSenha = '';
  }

  aoFazerLogin() {
    if (!this.email || !this.senha) {
      this.erro = 'Preencha todos os campos.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.authService.login(this.email, this.senha)
      .then(() => this.router.navigate(['/pokemons']))
      .catch(() => {
        this.erro = 'Email ou senha incorretos.';
        this.carregando = false;
      });
  }

  aoFazerCadastro() {
    if (!this.email || !this.senha || !this.confirmarSenha) {
      this.erro = 'Preencha todos os campos.';
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      this.erro = 'As senhas não coincidem.';
      return;
    }

    if (this.senha.length < 6) {
      this.erro = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.authService.cadastrar(this.email, this.senha)
      .then(() => this.router.navigate(['/pokemons']))
      .catch(() => {
        this.erro = 'Erro ao criar conta. Tente outro email.';
        this.carregando = false;
      });
  }

  aoFazerLoginComGoogle() {
    this.carregando = true;
    this.erro = '';

    this.authService.loginComGoogle()
      .then(() => this.router.navigate(['/pokemons']))
      .catch(() => {
        this.erro = 'Erro ao entrar com Google.';
        this.carregando = false;
      });
  }
}