import { Component, input } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { IComment } from '../../../model/comment.model';

@Component({
  selector: 'app-comments',
  imports: [NgClass, CommonModule],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {
  comments = input<IComment[]>();

  tab = 1;
}
