import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemonService';

@Component({
  selector: 'app-pokemon-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pokemon-detalhe.html',
  styleUrl: './pokemon-detalhe.scss'
})
export class PokemonDetalheComponent implements OnInit {
  pokemon: any = null;
  carregando: boolean = true;

  coresTipo: { [key: string]: string } = {
    fire: '#FF6B35',
    water: '#4FC3F7',
    grass: '#66BB6A',
    electric: '#FFD54F',
    psychic: '#F48FB1',
    ice: '#80DEEA',
    dragon: '#7E57C2',
    dark: '#546E7A',
    fairy: '#F8BBD9',
    normal: '#BDBDBD',
    fighting: '#EF5350',
    flying: '#90CAF9',
    poison: '#AB47BC',
    ground: '#BCAAA4',
    rock: '#8D6E63',
    bug: '#AED581',
    ghost: '#5C6BC0',
    steel: '#78909C',
  };

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pokemonService.getPokemonDetalhe(id).subscribe({
        next: (dados) => {
          this.pokemon = dados;
          this.carregando = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.carregando = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  get altura(): string {
    return (this.pokemon.height / 10).toFixed(1) + ' m';
  }

  get peso(): string {
    return (this.pokemon.weight / 10).toFixed(1) + ' kg';
  }

  corDoTipo(tipo: string): string {
    return this.coresTipo[tipo] ?? '#BDBDBD';
  }

  porcentagemStat(valor: number): number {
    return Math.round((valor / 255) * 100);
  }

  nomeStat(stat: string): string {
    const nomes: { [key: string]: string } = {
      'hp': 'HP',
      'attack': 'Ataque',
      'defense': 'Defesa',
      'special-attack': 'Sp. Ataque',
      'special-defense': 'Sp. Defesa',
      'speed': 'Velocidade'
    };
    return nomes[stat] ?? stat;
  }
}