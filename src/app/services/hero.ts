/*import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Hero {}*/

import { Injectable, signal } from '@angular/core';
import { Hero } from '../models/hero';
@Injectable({ providedIn: 'root' })
export class HeroService {
// signal interne mutable
private readonly _heroes = signal<Hero[]>([
{ id: 1, name: 'Superman', power: 'Vol, force', birthday: new
 Date(1938, 5, 1) },
{ id: 2, name: 'Batman', power: 'Intellect, gadgets', birthday: new
 Date(1939, 4, 1) },
{ id: 3, name: 'Wonder Woman', power: 'Force, lasso', birthday: new
 Date(1941, 11, 1) },
{ id: 4, name: 'Spider-Man', power: 'Agilité, toiles', birthday: new
 Date(1962, 7, 1) },
]);
// exposition lecture seule
readonly heroes = this._heroes.asReadonly();
/** Met à jour un héros existant (immuable). */
update(updated: Hero): void {
this._heroes.update(list =>
list.map(h => (h.id === updated.id ? { ...updated } : h))
);
}
}