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
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<h1>{{ texto }}</h1>`,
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
}
