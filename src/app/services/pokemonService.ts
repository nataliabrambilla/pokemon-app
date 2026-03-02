import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getTodosOsNomes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon?limit=100000&offset=0`);
  }

  getPokemons(limit: number = 20, offset: number = 0): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`).pipe(
      switchMap((resposta: any) => {
        const requisicoes = resposta.results.map((p: any) =>
          this.http.get(p.url)
        );
        return forkJoin(requisicoes).pipe(
          map((detalhes) => ({
            count: resposta.count,
            pokemons: (detalhes as any[]).map((d: any) => ({
              nome: d.name,
              index: d.id,
              imagem: d.sprites?.other?.['official-artwork']?.front_default
                      ?? d.sprites?.front_default ?? ''
            }))
          }))
        );
      })
    );
  }

  getPokemonPorId(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon/${id}`);
  }

  getPokemonDetalhe(id: string | number): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon/${id}`);
  }
}