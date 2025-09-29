import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
export class AppComponent {
  constructor(iconReg: MatIconRegistry, sanitizer: DomSanitizer) {
    // Close
    iconReg.addSvgIconLiteral(
      'close',
      sanitizer.bypassSecurityTrustHtml(
        `<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
           <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12
                    5 17.59 6.41 19 12 13.41 17.59 19 19 17.59
                    13.41 12 19 6.41z"/>
         </svg>`
      )
    );

    // Assignment
    iconReg.addSvgIconLiteral(
      'assignment',
      sanitizer.bypassSecurityTrustHtml(
        `<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
           <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5
                    c-1.1 0-2 .9-2 2v14a2 2 0 0 0 2 2h14
                    a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 0
                    c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1
                    .45-1 1-1zM7 8h10v2H7V8zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"/>
         </svg>`
      )
    );

    // Add shopping cart
    iconReg.addSvgIconLiteral(
      'add_shopping_cart',
      sanitizer.bypassSecurityTrustHtml(
        `<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
           <path d="M11 9h2V7h2V5h-2V3h-2v2H9v2h2v2zm-4.12 9
                    a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm10 0
                    a1.5 1.5 0 1 0 .01 3 1.5 1.5 0 0 0-.01-3zM7.16 14.26
                    l.03.12c.16.36.52.62.93.62h7.62c.41 0 .77-.24.93-.6L19.9 9H8.21
                    L7.6 7H4V5h4l2.1 5h9.45l-1.74 4H8.12l-.96-2H4v-2h2.62l1.54 3.26z"/>
         </svg>`
      )
    );

    // Save
    iconReg.addSvgIconLiteral(
      'save',
      sanitizer.bypassSecurityTrustHtml(
        `<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
           <path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14
                    a2 2 0 0 0 2-2V7l-4-4zm-5 16a4 4 0 1 1 0-8
                    4 4 0 0 1 0 8zM6 8V5h9v3H6z"/>
         </svg>`
      )
    );

    // Autorenew (spinner)
    iconReg.addSvgIconLiteral(
      'autorenew',
      sanitizer.bypassSecurityTrustHtml(
        `<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
           <path d="M12 6V3L8 7l4 4V8c2.76 0 5 2.24 5 5
                    0 1.64-.8 3.1-2.02 4l1.46 1.46A6.96 6.96 0 0 0 19 13
                    c0-3.87-3.13-7-7-7zm-5 6c0-1.64.8-3.1 2.02-4L7.56 6.54A6.96 6.96 0 0 0 5 13
                    c0 3.87 3.13 7 7 7v3l4-4-4-4v3c-2.76 0-5-2.24-5-5z"/>
         </svg>`
      )
    );
  }
}
