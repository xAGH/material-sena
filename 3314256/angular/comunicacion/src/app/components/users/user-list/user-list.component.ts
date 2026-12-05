import { Component, signal, WritableSignal } from '@angular/core';
import { User } from '../user';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-list',
  imports: [UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent {
  users: WritableSignal<User[]> = signal([
    {
      id: crypto.randomUUID(),
      name: 'Ana Gómez',
      age: 24,
      email: 'ana.gomez@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Carlos Pérez',
      age: 31,
      email: 'carlos.perez@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Laura Martínez',
      age: 19,
      email: 'laura.martinez@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Andrés Ramírez',
      age: 27,
      email: 'andres.ramirez@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Sofía Herrera',
      age: 22,
      email: 'sofia.herrera@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Julián Torres',
      age: 35,
      email: 'julian.torres@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Valentina Ríos',
      age: 29,
      email: 'valentina.rios@example.com',
    },
    {
      id: crypto.randomUUID(),
      name: 'Mateo Castaño',
      age: 18,
      email: 'mateo.castano@example.com',
    },
  ]);

  usuariosSeleccionados = signal<User[]>([]);

  usuarioSeleccionado(userId: string) {
    console.log('Usuario seleccionado: ', userId);
    console.log(this.usuariosSeleccionados());
  }
}
