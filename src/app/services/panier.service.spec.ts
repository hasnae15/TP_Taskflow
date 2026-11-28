import { TestBed } from '@angular/core/testing';
import { PanierService } from './panier.service';

describe('PanierService', () => {
  let service: PanierService;
  const clavier = { id: 1, nom: 'Clavier', prix: 10, description: 'test' };
  const souris = { id: 2, nom: 'Souris', prix: 5, description: 'test' };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PanierService);
  });

  it('should start empty', () => {
    expect(service.nombreArticles()).toBe(0);
    expect(service.total()).toBe(0);
  });

  it('should add products and compute the total', () => {
    service.ajouter(clavier);
    service.ajouter(souris);

    expect(service.nombreArticles()).toBe(2);
    expect(service.total()).toBe(15);
  });

  it('should increase the quantity of the same product', () => {
    service.ajouter(clavier);
    service.ajouter(clavier);

    expect(service.panier().length).toBe(1);
    expect(service.nombreArticles()).toBe(2);
    expect(service.total()).toBe(20);
  });

  it('should remove a product and empty the cart', () => {
    service.ajouter(clavier);
    service.ajouter(souris);

    service.retirer(1);
    expect(service.nombreArticles()).toBe(1);

    service.vider();
    expect(service.panier().length).toBe(0);
  });
});
