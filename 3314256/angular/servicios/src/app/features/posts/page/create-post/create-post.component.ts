import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-create-post',
  imports: [],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.scss',
})
export class CreatePostComponent {
  protected postService = inject(PostService);
  post: WritableSignal<Post | null> = signal(null);

  createPost() {
    this.postService.getPosts().subscribe({
      error: (error) => {
        console.log(error);
      },
      next: (post) => {
        this.post.set(post);
      },
      // complete: () => {},
    });
  }
}
