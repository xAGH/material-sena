import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input, model, output } from '@angular/core';
import { DuracionPipe } from '../../../pipes/duracion.pipe';
import { User } from '../user';

@Component({
  selector: 'app-user-card',
  imports: [UpperCasePipe, CurrencyPipe, DatePipe, DuracionPipe],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {
  user = input.required<User>();
  seleccionar = output<string>();

  date = new Date().toISOString();

  cantidadSeleccionados = model<User[]>([]);

  seleccionado = computed(() => {
    return (
      this.cantidadSeleccionados().length > 0 &&
      this.cantidadSeleccionados().find(
        (user) => (user.id = this.user().id),
      ) !== undefined
    );
  });

  seleccionarUsuario(user: User, event: any) {
    this.seleccionar.emit(user.id);
    this.cantidadSeleccionados.update((v) => [...v, user]);
  }
}
