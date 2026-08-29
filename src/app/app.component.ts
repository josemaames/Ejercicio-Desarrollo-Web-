import { Component } from '@angular/core';

interface Feature {
  id: 'angular' | 'scss' | 'docker' | 'rocket';
  title: string;
  text: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Frontend Demo';
  year = new Date().getFullYear();

  // Contador interactivo (demo de binding en Angular)
  count = 0;

  // Toggle de tema
  dark = true;

  features: Feature[] = [
    { id: 'angular', title: 'Angular 16', text: 'App standalone-ready con TypeScript y RxJS.' },
    { id: 'scss', title: 'SCSS', text: 'Estilos con variables y layout responsive.' },
    { id: 'docker', title: 'Docker', text: 'Build multi-stage servido con Nginx.' },
    { id: 'rocket', title: 'Listo para demo', text: 'Un comando y corriendo en el navegador.' }
  ];

  inc(): void { this.count++; }
  dec(): void { this.count--; }
  reset(): void { this.count = 0; }

  toggleTheme(): void { this.dark = !this.dark; }
}
