import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonDetalhe } from './pokemon-detalhe';

describe('PokemonDetalhe', () => {
  let component: PokemonDetalhe;
  let fixture: ComponentFixture<PokemonDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonDetalhe],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonDetalhe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
