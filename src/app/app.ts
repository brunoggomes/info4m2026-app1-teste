import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly nomeTurma = 'Info 4M';
  protected readonly disciplinas: any[] = []

  constructor() {
    this.disciplinas = [
      {
        nome: 'PPI',
        docente: 'Bruno',
        ch: '120'
      },
      {
        nome: 'Espanhol',
        docente: 'Erika',
        ch: '80'
      },
      {
        nome: 'PDS',
        docente: 'Álvaro',
        ch: '80'
      },
      {
        nome: 'Biologia',
        docente: 'Andréa',
        ch: '120'
      },
      {
        nome: 'SOR',
        docente: 'Rodrigo',
        ch: '120'
      },
      {
        nome: 'Português',
        docente: 'Regina',
        ch: '180'
      },
    ]
  }
}
