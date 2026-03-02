import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Pokemons } from './pages/pokemons/pokemons';
import { PokemonDetalheComponent } from './pages/pokemon-detalhe/pokemon-detalhe';
import { LoginComponent } from './pages/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: Home },
  { path: 'pokemons', component: Pokemons, canActivate: [authGuard] },
  { path: 'pokemon/:id', component: PokemonDetalheComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];