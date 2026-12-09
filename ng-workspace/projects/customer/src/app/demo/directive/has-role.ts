import { Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasRole]',
})
export class HasRole {
  templateRef = inject(TemplateRef);
  vcRef = inject(ViewContainerRef);
  requiredRole = 'ADMIN';
  currentRole!: string;
  elseTemplateRef: TemplateRef<unknown> | null = null;

  @Input() set appHasRole(role: string) {
    console.log('ROLE : ', role);
    this.currentRole = role;
    this.updateView();
  }

  // Micro syntax
  @Input() set appHasRoleElse(elseTemplateRef: TemplateRef<unknown> | null) {
    console.log('Inside Else', elseTemplateRef);
    this.elseTemplateRef = elseTemplateRef;
  }

  updateView() {
    const isAuthorized = this.requiredRole === this.currentRole;
    if (isAuthorized) {
      this.vcRef.clear();
      this.vcRef.createEmbeddedView(this.templateRef);
    } else {
      this.vcRef.clear();
      // console.log('Else template Ref : ', this.elseTemplateRef);
      // if (this.elseTemplateRef) {
      //   this.vcRef.createEmbeddedView(this.elseTemplateRef);
      // }
    }
  }
}
