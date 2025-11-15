import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[mudaCor]',
  standalone: true,
})
export class MudaCorDirective {
  @HostBinding('style.color') cor = 'var(--ion-color-primary)';
  @HostBinding('style.backgroundColor') bcor = 'transparent';

  @HostListener('mouseenter') onEnter() {
    this.cor = '#fff';
    this.bcor = 'var(--ion-color-primary)';
  }

  @HostListener('mouseleave') onLeave() {
    this.cor = 'var(--ion-color-primary)';
    this.bcor = 'transparent';
  }

  constructor() {}
}
