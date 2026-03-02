import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, List, Zap, Code, Search, Star, Shield } from 'lucide-angular';
import { PokemonService } from '../../services/pokemonService';

interface PokemonPrevia {
  nome: string;
  index: number;
  imagem: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  titulo: string = 'Explore o mundo Pokémon';
  subtitulo: string = 'Acesse o maior app Pokémon digital com mais de 1000 pokémons, detalhes completos e muito mais.';

  readonly icons = { List, Zap, Code, Search, Star, Shield };

  pokemonsPrevia: PokemonPrevia[] = [];

  private pokemonService = inject(PokemonService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.pokemonService.getPokemons(5, 0).subscribe({
      next: (resposta) => {
        this.pokemonsPrevia = resposta.pokemons.slice(0, 5);
        this.cdr.detectChanges();
      }
    });
  }
}