/*import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initials',
})
export class InitialsPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}*/

import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
name: 'initials',
standalone: true,
})
export class InitialsPipe implements PipeTransform {
/**
* Transforme un nom en initiales : "Wonder Woman" -> "WW".
* Maximum 2 lettres pour éviter "PSGS" sur des noms longs.
*/
transform(value: string | null | undefined, max: number = 2): string {
if (!value) return '';
return value
.trim()
.split(/\s+/)
.slice(0, max)
.map(part => part[0]?.toUpperCase() ?? '')
.join('');
}
}
