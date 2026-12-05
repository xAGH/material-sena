import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  protected http = inject(HttpClient);
  private url = `${environment.API_URL}/posts`;

  getPosts() {
    return this.http.post<Post>(this.url, {
      title: 'Crear POST en jsonplaceholder',
      body: 'Se debe crear una tarea en la API',
      userId: 1,
    });
  }
}
