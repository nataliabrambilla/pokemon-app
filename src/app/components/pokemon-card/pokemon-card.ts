import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.scss'
})
export class PokemonCard {
  @Input() nome: string = '';
  @Input() imagem: string = '';
  @Input() index: number = 0;

  @Output() pokemonSelecionado = new EventEmitter<string>();

  constructor(private router: Router) {}

  aoClicar() {
    console.log('clicou! index:', this.index, 'nome:', this.nome);
    this.pokemonSelecionado.emit(this.nome);
    this.router.navigate(['/pokemon', this.index]);
  }
}