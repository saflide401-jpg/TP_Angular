import { Component } from '@angular/core';
import { HeroListComponent } from './components/hero-list/hero-list';
@Component({
selector: 'app-root',
standalone: true,
imports: [HeroListComponent],
template: `
<div class="shell">
<h1>Tour of Heroes</h1>
<app-hero-list />
</div>
`,
styles: [`
.shell { max-width: 960px; margin: 32px auto; padding: 0 24px;
font-family: system-ui, sans-serif; }
h1 { color: #dd0031; border-bottom: 2px solid #dd0031;
padding-bottom: 8px; }
`],
})
export class AppComponent {}