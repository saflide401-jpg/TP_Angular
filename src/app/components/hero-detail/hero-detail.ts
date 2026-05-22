/*import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-detail',
  imports: [],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css',
})
export class HeroDetail {}*/

import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Hero } from '../../models/hero';
@Component({
selector: 'app-hero-detail',
standalone: true,
imports: [FormsModule, DatePipe],
templateUrl: './hero-detail.html',
styleUrl: './hero-detail.css',
})
export class HeroDetailComponent {
// input() remplace @Input(). .required force la transmission par le parent.
hero = input.required<Hero>();
// output() remplace @Output() + EventEmitter.
save = output<Hero>();
// copie locale pour l'édition (ne mute pas le parent tant qu'on n'a pas validé)
draft: Hero | null = null;
startEdit() {
this.draft = { ...this.hero() };
}
commit() {
if (this.draft) {
this.save.emit(this.draft);
this.draft = null;
}
}
cancel() {
this.draft = null;
}
}
