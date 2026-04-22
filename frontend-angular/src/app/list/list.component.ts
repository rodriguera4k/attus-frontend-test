import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Pessoa {
  id: number;
  nome: string;
}

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './list.component.html',
})
export class ListComponent {
  pessoas: Pessoa[] = [
    { id: 1, nome: 'João' },
    { id: 2, nome: 'Maria' },
    { id: 3, nome: 'Pedro' },
  ];

  atualizarLista(): void {
    // Simula atualização (nova referência do array)
    this.pessoas = this.pessoas.map((p) => ({
      ...p,
      nome: p.nome + ' ✔',
    }));
  }

  trackById(index: number, item: Pessoa): number {
    return item.id;
  }
}
