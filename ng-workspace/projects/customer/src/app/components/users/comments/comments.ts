import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { IComment } from '../../../model/comment.model';

@Component({
  selector: 'app-comments',
  imports: [CommonModule],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {
  comments = input<IComment[]>();

  tab = 1;
}
