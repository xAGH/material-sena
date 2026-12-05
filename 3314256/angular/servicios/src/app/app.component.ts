import { Component } from '@angular/core';
import { CreatePostComponent } from './features/posts/page/create-post/create-post.component';
import { UserListComponent } from './features/users/pages/user-list/user-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [UserListComponent, CreatePostComponent],
})
export class AppComponent {}
