import { Component, signal, computed, effect } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  texto: string;
  hecha: boolean;
}

const STORAGE_KEY = 'gestor-tareas';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // --- Interpolación: título de la app ---
  protected readonly title = signal('Gestor de Tareas');

  // --- Pipe: fecha actual mostrada con | date:'fullDate' ---
  protected readonly hoy = signal(new Date());

  // --- Two-way data binding: sincroniza el <input> con TS ---
  protected nuevaTarea = '';

  // --- Arreglo de tareas (signal para que funcione en modo zoneless) ---
  protected readonly tareas = signal<Tarea[]>(this.cargar());

  // Derivados
  protected readonly pendientes = computed(
    () => this.tareas().filter((t) => !t.hecha).length,
  );

  // Tema claro / oscuro
  protected readonly dark = signal(true);

  constructor() {
    // Persistir en localStorage cada vez que cambie el arreglo
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tareas()));
      } catch {
        /* almacenamiento no disponible */
      }
    });
  }

  // --- Evento (click): agrega el texto ingresado al arreglo ---
  agregarTarea(): void {
    const texto = this.nuevaTarea.trim();
    if (!texto) return;
    this.tareas.update((lista) => [
      ...lista,
      { id: Date.now(), texto, hecha: false },
    ]);
    this.nuevaTarea = '';
  }

  alternar(id: number): void {
    this.tareas.update((lista) =>
      lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)),
    );
  }

  eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  limpiar(): void {
    this.tareas.set([]);
  }

  toggleTema(): void {
    this.dark.update((v) => !v);
  }

  private cargar(): Tarea[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Tarea[]) : [];
    } catch {
      return [];
    }
  }
}
