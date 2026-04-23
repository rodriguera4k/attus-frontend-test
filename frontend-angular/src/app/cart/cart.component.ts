import { Component, computed, effect, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  itens = signal<Item[]>([]);

  total = computed(() => this.itens().reduce((acc, item) => acc + item.preco * item.quantidade, 0));

  totalChanged = output<number>();

  constructor() {
    effect(() => {
      this.totalChanged.emit(this.total());
    });
  }

  adicionarItem(item: Item) {
    this.itens.update((lista) => {
      const existente = lista.find((i) => i.id === item.id);

      if (existente) {
        return lista.map((i) => (i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i));
      }

      return [...lista, { ...item, quantidade: 1 }];
    });
  }

  removerItem(id: number) {
    this.itens.update((lista) =>
      lista
        .map((i) => (i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i))
        .filter((i) => i.quantidade > 0),
    );
  }
}
