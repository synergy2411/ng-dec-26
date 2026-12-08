import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-comments',
  imports: [NgClass],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {
  tab = 1;
}
