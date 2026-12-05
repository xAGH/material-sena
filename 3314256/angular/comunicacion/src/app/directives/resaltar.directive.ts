import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appResaltar]',
  host: {
    '(mouseenter)': 'activo.set(true)',
    '(mouseleave)': 'activo.set(false)',
    '[style.backgroundColor]': "activo() ? color() || '#fff3c4' : null",
  },
})
export class Resaltar {
  color = input('', { alias: 'appResaltar' });
  protected activo = signal(false);
}
