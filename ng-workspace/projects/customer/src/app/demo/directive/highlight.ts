import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  @Input() favColor!: string;

  @HostBinding('style.backgroundColor') bgColor: string = 'lightblue';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.bgColor = this.favColor;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.bgColor = 'lightblue';
  }
  // elementRef = inject(ElementRef);
  // renderer2 = inject(Renderer2);

  // constructor() {
  // this.renderer2.setStyle(this.elementRef.nativeElement, 'color', 'orange');

  // console.log(this.elementRef.nativeElement);
  // this.elementRef.nativeElement.style.backgroundColor = 'lightgreen';
  // }
}
