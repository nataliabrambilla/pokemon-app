import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { PokemonService } from '../../services/pokemonService';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';

interface Pokemon {
  nome: string;
  imagem: string;
  index: number;
}

@Component({
  selector: 'app-pokemons',
  imports: [PokemonCard, FormsModule],
  templateUrl: './pokemons.html',
  styleUrl: './pokemons.scss',
})
export class Pokemons implements OnInit {
  todosOsNomes: { name: string; url: string }[] = [];
  pokemons: Pokemon[] = [];
  carregando: boolean = true;
  pokemonSelecionadoNome: string = '';

  paginaAtual: number = 1;
  porPagina: number = 20;
  totalPokemons: number = 0;
  totalPaginas: number = 0;

  termoBusca: string = '';
  erroBusca: string = '';
  private debounceTimer: any;

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.pokemonService.getTodosOsNomes().subscribe({
      next: (resposta) => {
        this.todosOsNomes = resposta.results;
        this.buscarPokemons();
      }
    });
  }

  aoBuscar() {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.paginaAtual = 1;
      if (!this.termoBusca.trim()) {
        this.buscarPokemons();
      } else {
        this.filtrarLocalmente();
      }
    }, 300);
  }

  filtrarLocalmente() {
    this.carregando = true;
    this.pokemons = [];

    const resultado = this.todosOsNomes.filter(p =>
      p.name.includes(this.termoBusca.toLowerCase().trim())
    );

    this.totalPokemons = resultado.length;
    this.totalPaginas = Math.ceil(resultado.length / this.porPagina);

    const offset = (this.paginaAtual - 1) * this.porPagina;
    const paginados = resultado.slice(offset, offset + this.porPagina);
    const requisicoes = paginados.map((p: any) =>
      this.pokemonService.getPokemonPorId(this.extrairId(p.url))
    );

    forkJoin(requisicoes).subscribe({
      next: (detalhes: any[]) => {
        this.pokemons = detalhes.map((d: any) => ({
          nome: d.name,
          index: d.id,
          imagem: d.sprites.other['official-artwork'].front_default
                  ?? d.sprites.front_default
        }));
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.erroBusca = 'Nenhum pokémon encontrado.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  buscarPokemons() {
    this.carregando = true;
    const offset = (this.paginaAtual - 1) * this.porPagina;

    this.pokemonService.getPokemons(this.porPagina, offset).subscribe({
      next: (resposta) => {
        this.totalPokemons = resposta.count;
        this.totalPaginas = Math.ceil(this.totalPokemons / this.porPagina);
        this.pokemons = resposta.pokemons;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro:', erro);
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  irParaPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaAtual = pagina;
    if (this.termoBusca.trim()) {
      this.filtrarLocalmente();
    } else {
      this.buscarPokemons();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  limparBusca() {
    this.termoBusca = '';
    this.erroBusca = '';
    this.paginaAtual = 1;
    this.buscarPokemons();
  }

  extrairId(url: string): number {
    const partes = url.split('/').filter(Boolean);
    return parseInt(partes[partes.length - 1]);
  }

  get paginas(): (number | string)[] {
    const paginas: (number | string)[] = [];
    const delta = 2;
    for (let i = 1; i <= this.totalPaginas; i++) {
      if (
        i === 1 ||
        i === this.totalPaginas ||
        (i >= this.paginaAtual - delta && i <= this.paginaAtual + delta)
      ) {
        paginas.push(i);
      } else if (
        i === this.paginaAtual - delta - 1 ||
        i === this.paginaAtual + delta + 1
      ) {
        paginas.push('...');
      }
    }
    return paginas;
  }

  aoSelecionarPokemon(nome: string) {
    this.pokemonSelecionadoNome = nome;
  }
}