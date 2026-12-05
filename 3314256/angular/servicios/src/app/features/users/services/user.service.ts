import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  // private http = inject(HttpClient);

  getUsers() {
    const users = httpResource<User[]>(() => `${environment.API_URL}/users`, {
      defaultValue: [],
    });
    return users;
  }
}
