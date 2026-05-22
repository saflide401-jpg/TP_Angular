/*import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-list',
  imports: [],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css',
})
export class HeroList {}*/

import { Component, computed, inject, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Hero } from '../../models/hero';
import { HeroService } from '../../services/hero';
import { HeroDetailComponent } from '../hero-detail/hero-detail';
import { InitialsPipe } from '../../pipes/initials-pipe';
@Component({
selector: 'app-hero-list',
standalone: true,
imports: [UpperCasePipe, HeroDetailComponent, InitialsPipe],
templateUrl: './hero-list.component.html',
styleUrl: './hero-list.component.css',
})
export class HeroListComponent {
private readonly service = inject(HeroService);
readonly heroes = this.service; // signal lecture seule
readonly selectedId = signal<number | null>(null);
// computed : se met à jour automatiquement quand heroes() ou selectedId() changent
readonly selected = computed(() =>
this.heroes().find(h => h.id === this.selectedId()) ?? null
);
select(hero: Hero) {
this.selectedId.set(hero.id);
}
isSelected(hero: Hero): boolean {
return hero.id === this.selectedId();
}
onSave(updated: Hero) {
this.service.update(updated);
}
}
