import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';
import { switchMap, map } from 'rxjs/operators';
import { of, Subscription } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SearchComponent } from './search/search.component';
import { ListComponent } from './list/list.component';
import { CartComponent } from './cart/cart.component';

@Injectable()
class PessoaService {
  buscarPorId(id: number) {
    return of({ id, nome: 'João' }).pipe(delay(500));
  }

  buscarQuantidadeFamiliares(id: number) {
    return of(3).pipe(delay(500));
  }
}

@Component({
  selector: 'app-root',
  providers: [PessoaService],
  imports: [SearchComponent, ListComponent, CartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class AppComponent implements OnInit, OnDestroy {
  texto: string = '';
  contador = 0;
  subscriptionBuscarPessoa!: Subscription;

  constructor(
    private readonly pessoaService: PessoaService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const pessoaId = 1;

    this.subscriptionBuscarPessoa = this.pessoaService
      .buscarPorId(pessoaId)
      .pipe(
        switchMap((pessoa) =>
          this.pessoaService.buscarQuantidadeFamiliares(pessoaId).pipe(
            map((qtd) => ({
              nome: pessoa.nome,
              qtd,
            })),
          ),
        ),
      )
      .subscribe(({ nome, qtd }) => {
        this.texto = `Nome: ${nome} | familiares: ${qtd}`;
        this.cdr.markForCheck();
      });

    setInterval(() => this.contador++, 1000);
  }

  ngOnDestroy(): void {
    this.subscriptionBuscarPessoa?.unsubscribe();
  }

  onTotalChange(total: number) {
    console.log('Total do carrinho:', total);
  }
}
