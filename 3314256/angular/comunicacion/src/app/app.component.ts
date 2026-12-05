import { Component } from '@angular/core';
import { UserListComponent } from './components/users/user-list/user-list.component';
import { Resaltar } from './directives/resaltar.directive';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [UserListComponent, Resaltar],
})
export class AppComponent {}
