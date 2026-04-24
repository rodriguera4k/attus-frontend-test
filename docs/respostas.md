# 1.1 Refatoração — TypeScript e Qualidade de Código

## 📌 Objetivo

Melhorar a qualidade do código aplicando boas práticas de TypeScript, organização, legibilidade e reutilização, eliminando problemas como uso de `any`, duplicação de lógica e ausência de tratamento de erros.

---

## 🔍 Problemas identificados no código original

O código apresentado possui alguns pontos que podem causar erros e dificultar manutenção:

* Uso excessivo de `any`, eliminando os benefícios da tipagem do TypeScript
* Repetição de lógica para buscar produto por ID
* Uso de `for` manual ao invés de métodos mais modernos
* Falta de tratamento para quando o produto não é encontrado
* Comparação com `==` ao invés de `===`
* Regra de negócio fora da entidade (ex: verificação de estoque)
* Código pouco legível (concatenação de strings)

---

## ✅ Melhorias aplicadas

### 1. Tipagem forte (remoção de `any`)

Todos os atributos e parâmetros foram tipados corretamente (`number`, `string`, etc.), garantindo maior segurança e evitando erros em tempo de execução.

**Benefício:**
Melhor autocomplete, validação em tempo de compilação e código mais confiável.

---

### 2. Encapsulamento da regra de negócio

A verificação de estoque foi movida para dentro da classe `Produto`, criando o método:

```ts
temEstoque(): boolean
```

**Benefício:**
Responsabilidade centralizada na entidade correta (orientação a objetos).

---

### 3. Remoção de código duplicado (DRY)

Foi criado um método privado:

```ts
buscarProdutoPorId(produtoId: number)
```

Esse método é reutilizado nas outras funções.

**Benefício:**
Evita repetição e facilita manutenção.

---

### 4. Uso de métodos modernos (`find`)

Substituição do loop `for` por:

```ts
this.produtos.find(...)
```

**Benefício:**
Código mais limpo, declarativo e fácil de entender.

---

### 5. Tratamento de erro

Agora há validação caso o produto não seja encontrado:

```ts
if (!produto) {
  throw new Error('Produto não encontrado');
}
```

**Benefício:**
Evita erros inesperados em runtime.

---

### 6. Uso de `===` ao invés de `==`

Comparações foram ajustadas para evitar coerção de tipos.

**Benefício:**
Maior precisão nas comparações.

---

### 7. Uso de `readonly`

O `id` do produto foi definido como imutável:

```ts
public readonly id: number
```

**Benefício:**
Evita alterações indevidas em propriedades críticas.

---

### 8. Melhoria na legibilidade (Template Strings)

Concatenação de strings foi substituída por:

```ts
`${produto.id} - ${produto.descricao} (${produto.quantidadeEstoque}x)`
```

**Benefício:**
Código mais limpo e fácil de ler.

---

### 9. Organização em arquivos

Separação em responsabilidades:

* `Produto` → modelo (entidade)
* `Verdureira` → serviço/regra de negócio

**Benefício:**
Melhor estrutura e escalabilidade do projeto.

---

## 🧠 Conclusão

A refatoração melhora significativamente a qualidade do código ao aplicar princípios como:

* Tipagem forte
* Separação de responsabilidades
* Reutilização de código (DRY)
* Código limpo e legível
* Segurança contra erros

Essas melhorias tornam o código mais sustentável, escalável e alinhado com boas práticas de desenvolvimento em TypeScript.

---

## 1.2 Generics e Tipos Utilitários

Foi implementada uma função genérica `filtrarEPaginar<T>` que permite aplicar filtros e paginação sobre qualquer tipo de dado, garantindo tipagem forte.

A função recebe:

- Um array de dados do tipo genérico `T`
- Uma função de filtro `(item: T) => boolean`
- Parâmetros de paginação (página e tamanho)

O retorno é um objeto do tipo `Pagina<T>`, contendo os itens da página atual e o total de registros filtrados.

A utilização de Generics permite reutilização da função para diferentes tipos sem perda de segurança de tipos.

A paginação é realizada através do cálculo de índices e uso de `slice`, evitando mutações no array original.

### Exemplo de uso

Foi utilizado um array de usuários com filtro por nome, demonstrando a flexibilidade da função.

---

# 2.1 Change Detection e OnPush

## 📌 Problema

O componente utiliza `ChangeDetectionStrategy.OnPush`, porém o valor da propriedade `texto` não é exibido na tela após ser atualizado dentro de um `subscribe`.

---

## 🔍 Causa do problema

Ao utilizar a estratégia `OnPush`, o Angular altera o comportamento padrão de detecção de mudanças, tornando-o mais performático, porém mais restritivo.

Nesse modo, o Angular só executa a detecção de mudanças quando ocorre uma das seguintes situações:

* Mudança de referência em propriedades `@Input()`
* Eventos disparados pela interface (click, input, etc.)
* Uso do `async pipe`
* Execução manual da detecção de mudanças

No código apresentado, a atualização da propriedade ocorre dentro de um `subscribe`:

```ts
this.pessoaService.buscarPorId(1).subscribe((pessoa) => {
  this.texto = `Nome: ${pessoa.nome}`;
});
```

Essa atualização acontece de forma assíncrona e fora do ciclo de detecção padrão do Angular. Como não há nenhum dos gatilhos esperados pelo `OnPush`, a view não é atualizada.

Além disso, o uso de `setInterval` também não dispara a detecção de mudanças nesse modo.

---

## ✅ Solução

A solução consiste em notificar manualmente o Angular de que houve uma alteração no estado do componente, utilizando o `ChangeDetectorRef`.

---

## 🛠️ Implementação

Foi injetado o `ChangeDetectorRef` no componente e utilizado o método `markForCheck()` após a atualização da propriedade:

```ts
constructor(
  private readonly pessoaService: PessoaService,
  private readonly cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
  this.subscriptionBuscarPessoa = this.pessoaService
    .buscarPorId(1)
    .subscribe((pessoa) => {
      this.texto = `Nome: ${pessoa.nome}`;
      this.cdr.markForCheck();
    });

  setInterval(() => this.contador++, 1000);
}
```

---

## 🧠 Justificativa

O método `markForCheck()` sinaliza ao Angular que o componente deve ser verificado no próximo ciclo de detecção, mesmo utilizando a estratégia `OnPush`.

Isso garante a atualização da view sem a necessidade de alterar a estratégia de detecção, modificar o serviço ou remover o `setInterval`, conforme exigido pelo enunciado.

---

## 🧹 Boas práticas adicionais

Foi implementado o `unsubscribe` no `ngOnDestroy` para evitar memory leaks:

```ts
ngOnDestroy(): void {
  this.subscriptionBuscarPessoa?.unsubscribe();
}
```

---

## 🎯 Conclusão

O problema ocorre devido ao comportamento mais restritivo da estratégia `OnPush`, que não detecta automaticamente mudanças em operações assíncronas como `subscribe`.

A solução adequada é utilizar o `ChangeDetectorRef` para disparar manualmente a detecção de mudanças, garantindo a atualização da interface de forma controlada e performática.

---

## 2.2. RxJS — Eliminando subscriptions aninhadas

### 📌 Problema identificado

O código original apresentava uma chamada de `subscribe` dentro de outra, caracterizando um padrão conhecido como *callback hell*:

```typescript
this.pessoaService.buscarPorId(pessoaId).subscribe(pessoa => {
  this.pessoaService.buscarQuantidadeFamiliares(pessoaId).subscribe(qtd => {
    this.texto = `Nome: ${pessoa.nome} | familiares: ${qtd}`;
  });
});
```

---

### ⚠️ Problemas dessa abordagem

* Baixa legibilidade e manutenção difícil
* Múltiplas subscriptions desnecessárias
* Maior risco de memory leaks
* Não utilização adequada dos operadores RxJS

---

### 🎯 Objetivo da refatoração

* Eliminar subscriptions aninhadas
* Utilizar operadores RxJS apropriados
* Melhorar a organização e legibilidade
* Reduzir riscos de vazamento de memória

---

### ✅ Solução aplicada

Foi utilizada a combinação dos operadores `switchMap` e `map` para encadear as chamadas de forma reativa, mantendo apenas uma única subscription:

```typescript
this.subscriptionBuscarPessoa = this.pessoaService
  .buscarPorId(pessoaId)
  .pipe(
    switchMap((pessoa) =>
      this.pessoaService.buscarQuantidadeFamiliares(pessoaId).pipe(
        map((qtd) => ({
          nome: pessoa.nome,
          qtd
        }))
      )
    )
  )
  .subscribe(({ nome, qtd }) => {
    this.texto = `Nome: ${nome} | familiares: ${qtd}`;
    this.cdr.markForCheck();
  });
```

---

### 🔍 Explicação dos operadores

#### 🔄 switchMap

Permite substituir a chamada interna por um fluxo reativo, evitando múltiplas subscriptions e garantindo melhor controle de execução.

#### 🔁 map

Responsável por transformar e combinar os dados retornados das duas requisições.

---

### 🔐 Prevenção de memory leaks

A subscription foi armazenada e finalizada no ciclo de vida do componente:

```typescript
ngOnDestroy(): void {
  this.subscriptionBuscarPessoa?.unsubscribe();
}
```

---

### 🔗 Integração com Change Detection (2.1)

Como o componente utiliza `ChangeDetectionStrategy.OnPush`, foi necessário utilizar:

```typescript
this.cdr.markForCheck();
```

para garantir a atualização da view após a conclusão do fluxo assíncrono.

---

### ✅ Resultado final

* Código mais limpo e legível
* Eliminação de subscriptions aninhadas
* Uso adequado de operadores RxJS
* Integração correta com estratégia OnPush
* Redução de riscos de memory leaks

---
# 2.3. RxJS — Busca com Debounce

## 📌 Objetivo

Implementar um campo de busca reativo em Angular que atenda aos seguintes requisitos:

* Aguardar 500ms após o usuário parar de digitar antes de disparar a requisição (**debounce**)
* Cancelar requisições anteriores ao digitar novamente (**evitar race condition**)
* Exibir indicador de carregamento (**loading**) durante a requisição
* Evitar **memory leaks**
* Utilizar **async pipe** ao invés de subscriptions manuais

---

## 🧠 Abordagem

A solução foi construída utilizando **Reactive Forms** e operadores do **RxJS**, garantindo um fluxo reativo, performático e seguro.

A lógica principal se baseia no `valueChanges` do campo de busca, que é transformado por uma cadeia de operadores RxJS.

---

## 🛠️ Implementação

### 📁 Service — `search.service.ts`

Responsável por simular uma chamada de API:

```ts
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  buscar(termo: string) {
    return of([
      `${termo} resultado 1`,
      `${termo} resultado 2`,
      `${termo} resultado 3`
    ]).pipe(delay(1000));
  }

}
```

---

### 📁 Component — `search.component.ts`

Implementação do fluxo reativo:

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, BehaviorSubject } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
  finalize
} from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.component.html',
})
export class SearchComponent {

  searchControl = new FormControl('');
  resultados$!: Observable<string[]>;
  loading$ = new BehaviorSubject<boolean>(false);

  constructor(private searchService: SearchService) {
    this.initSearch();
  }

  private initSearch(): void {
    this.resultados$ = this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      tap(() => this.loading$.next(true)),
      switchMap((termo) =>
        this.searchService.buscar(termo ?? '').pipe(
          finalize(() => this.loading$.next(false))
        )
      )
    );
  }
}
```

---

### 📁 Template — `search.component.html`

Utilizando **async pipe** para controle automático de subscriptions:

```html
<input type="text" [formControl]="searchControl" placeholder="Buscar..." />

<div *ngIf="loading$ | async">
  🔄 Carregando...
</div>

<ul>
  <li *ngFor="let item of (resultados$ | async)">
    {{ item }}
  </li>
</ul>
```

---

## ⚙️ Operadores Utilizados

### ⏱️ `debounceTime(500)`

Aguarda 500ms após a última digitação antes de emitir valor
➡️ Reduz chamadas desnecessárias à API

---

### 🔁 `distinctUntilChanged()`

Evita emitir valores iguais consecutivos
➡️ Impede buscas redundantes

---

### 🔄 `switchMap()`

Substitui a requisição anterior pela nova
➡️ Cancela automaticamente requisições em andamento
➡️ Evita **race condition**

---

### 🔄 `tap()`

Executa efeitos colaterais sem alterar o fluxo
➡️ Utilizado para ativar o loading

---

### 🧹 `finalize()`

Executado ao finalizar a requisição
➡️ Garante que o loading seja desativado

---

## 🔒 Gerenciamento de Memória

A solução evita **memory leaks** por:

* Uso de **async pipe**, que realiza unsubscribe automático
* Ausência de `subscribe()` manual no componente
* Uso de `switchMap`, que cancela observables anteriores

---

## 🎯 Benefícios da Solução

* Código reativo e declarativo
* Melhor experiência do usuário (UX)
* Redução de chamadas desnecessárias
* Prevenção de condições de corrida (race condition)
* Gerenciamento automático de memória
* Facilidade de manutenção e escalabilidade

---

## ✅ Conclusão

A implementação atende integralmente aos requisitos propostos, utilizando boas práticas modernas do Angular e RxJS.
O uso de operadores como `debounceTime` e `switchMap`, aliado ao `async pipe`, garante uma solução eficiente, segura e alinhada com padrões de desenvolvimento profissionais.

---
# 2.4. Performance — OnPush e trackBy

## 📌 Objetivo

Analisar estratégias de otimização de performance na renderização de listas em Angular, considerando:

* Uso de `trackBy` em estruturas de repetição (`@for` / `*ngFor`)
* Uso da estratégia de detecção de mudanças `ChangeDetectionStrategy.OnPush`
* Impactos da estratégia padrão (`Default`)

---

## 🧠 Uso de `trackBy` e ganho de performance

### ❓ Problema

Ao renderizar listas com muitos itens, o Angular, por padrão, identifica mudanças comparando **referências de objetos**.

Quando a lista é atualizada (ex: via `.map()` ou nova resposta de API), todos os itens passam a ter **novas referências**, mesmo que seus dados não tenham mudado.

➡️ Resultado:
O Angular remove e recria todos os elementos do DOM.

---

### ✅ Solução: `trackBy`

O `trackBy` permite informar ao Angular como identificar unicamente cada item da lista.

---

### ✔ Implementação correta

```ts
trackById(index: number, item: Pessoa): number {
  return item.id;
}
```

```html
<li *ngFor="let pessoa of pessoas; trackBy: trackById">
  {{ pessoa.nome }}
</li>
```

---

### 🚀 Benefícios

* Reutilização de elementos do DOM
* Redução de re-renderizações
* Melhor performance em listas grandes
* Preservação de estado interno (inputs, foco, animações)

---

## ⚙️ Uso de ChangeDetectionStrategy.OnPush

### ❓ Problema

Por padrão, o Angular utiliza a estratégia `Default`, que executa detecção de mudanças em **toda a árvore de componentes** a cada evento assíncrono (cliques, timers, HTTP, etc).

Em listas grandes, isso gera múltiplos ciclos desnecessários.

---

### ✅ Solução: `OnPush`

A estratégia `OnPush` limita a detecção de mudanças apenas quando:

* Há mudança de referência em `@Input()`
* Um evento é disparado no componente
* Um observable com `async pipe` emite novo valor
* `markForCheck()` é chamado manualmente

---

### ✔ Implementação

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './list.component.html'
})
export class ListComponent {}
```

---

### 🚀 Benefícios

* Redução significativa de ciclos de change detection
* Melhor escalabilidade
* Maior previsibilidade de atualização da UI
* Melhor performance em componentes com muitos dados

---

## 🔥 Combinação: OnPush + trackBy

A combinação das duas estratégias é altamente eficiente:

| Estratégia | Função                                     |
| ---------- | ------------------------------------------ |
| `trackBy`  | Evita recriação desnecessária de DOM       |
| `OnPush`   | Evita ciclos desnecessários de verificação |

➡️ Resultado:
Renderização otimizada tanto em CPU quanto em manipulação de DOM

---

## ⚠️ Impacto da estratégia Default

Ao utilizar `ChangeDetectionStrategy.Default`:

* A árvore inteira de componentes é verificada a cada evento
* Listas grandes são reavaliadas constantemente
* Mesmo sem mudanças reais, há custo de processamento
* Pode gerar gargalos de performance em aplicações maiores

---

### 📉 Consequências práticas

* Queda de performance com listas grandes
* Maior consumo de CPU
* UI menos responsiva
* Renderizações desnecessárias

---

## ✅ Conclusão

O uso de `trackBy` em conjunto com `ChangeDetectionStrategy.OnPush` é essencial para garantir performance em aplicações Angular que lidam com grandes volumes de dados.

Essa abordagem:

* Minimiza operações no DOM
* Reduz ciclos de detecção de mudanças
* Melhora a escalabilidade da aplicação

A estratégia `Default`, embora mais simples, não é recomendada para cenários com listas grandes ou atualizações frequentes, devido ao seu custo elevado de processamento.

---
# 3.1 Gerenciamento de Estado com Signals

## 📌 Objetivo

Implementar o gerenciamento de estado local de um carrinho de compras utilizando Angular Signals, garantindo reatividade, simplicidade e alta performance sem uso de bibliotecas externas.

---

## 🔍 Problema

O gerenciamento de estado local em Angular, quando feito com abordagens tradicionais (como Subject ou lógica imperativa), pode gerar:

* Código mais complexo e verboso  
* Dificuldade de manutenção  
* Necessidade de gerenciamento manual de subscriptions  
* Baixa previsibilidade na reatividade  

---

## 🎯 Objetivo da implementação

* Utilizar a API moderna de Signals  
* Simplificar o gerenciamento de estado  
* Garantir reatividade automática  
* Manter o código declarativo e legível  

---

## ✅ Solução aplicada

A solução foi construída utilizando:

* signal → estado reativo  
* computed → estado derivado  
* effect → reação a mudanças  

---

## 🛠️ Implementação

### 📁 Estado reativo

```ts
itens = signal<Item[]>([]);
```

---

### 📁 Estado derivado (total)

```ts
total = computed(() =>
  this.itens().reduce((acc, item) => acc + item.preco * item.quantidade, 0)
);
```

---

### 📁 Ações

```ts
adicionar(item: Item) {
  this.itens.update(itens => [...itens, item]);
}

remover(id: number) {
  this.itens.update(itens => itens.filter(i => i.id !== id));
}
```

---

### 📁 Reação a mudanças

```ts
effect(() => {
  this.totalChanged.emit(this.total());
});
```

---

## ⚙️ Benefícios da solução

* Código mais simples  
* Reatividade automática  
* Melhor performance  
* Facilidade de manutenção  

---

## ⚠️ Limitações

* Não indicado para estado global complexo  
* Não possui DevTools  

---

## 🧠 Conclusão

Signals são ideais para estado local, oferecendo simplicidade e performance.

---

# 3.2 Gerenciamento de Estado com NgRx (To-do)

## 📌 Objetivo

Implementar o gerenciamento de estado global para uma lista de tarefas utilizando NgRx.

---

## 🔍 Problema

* Estado compartilhado complexo  
* Dificuldade de debug  
* Falta de padronização  

---

## 🎯 Objetivo da implementação

* Centralizar o estado  
* Garantir previsibilidade  
* Utilizar fluxo unidirecional  

---

## ✅ Solução aplicada

Uso de:

* Actions  
* Reducer  
* Selectors  
* Effects  

---

## 🛠️ Implementação

### 📁 Actions

```ts
loadTodos
loadTodosSuccess
loadTodosError
toggleTodoComplete
```

---

### 📁 State

```ts
export interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}
```

---

### 📁 Selectors

```ts
selectAllTodos
selectPendingTodos
```

---

### 📁 Effects

```ts
loadTodos$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadTodos),
    switchMap(() =>
      this.todoService.getTodos().pipe(
        map(todos => loadTodosSuccess({ todos })),
        catchError(error => of(loadTodosError({ error })))
      )
    )
  )
);
```

---

## ⚙️ Benefícios

* Escalabilidade  
* Organização  
* Previsibilidade  

---

## ⚠️ Considerações

* Maior complexidade  
* Mais boilerplate  

---

## 🧠 Conclusão

NgRx é ideal para estado global complexo, garantindo organização e escalabilidade.

---

## 📌 4.1 O que foi construído

### 🖥️ Tela de listagem de usuários

Foi desenvolvida uma tela de listagem de usuários seguindo o protótipo proposto, contendo:

---

### 📋 Listagem de usuários

* Exibição em formato de **cards**
* Cada card contém:

  * Nome do usuário
  * E-mail
  * Botão de editar

---

### 🔍 Filtro por nome

* Implementado filtro dinâmico por nome
* Utilizado **debounce de 300ms** para otimizar performance
* Evita múltiplas chamadas desnecessárias

---

### ⏳ Estados da aplicação

* Exibição de **loading** durante carregamento dos dados
* Tratamento de erro com mensagem amigável em caso de falha
* Atualização automática da lista após sucesso

---

### 🔌 Fonte de dados

* Dados provenientes de **API mockada**
* Implementação realizada via serviço Angular
* Simulação de requisições assíncronas

---

### ➕ Modal de cadastro

* Modal aberto através de botão de destaque (vermelho) na tela
* Interface reutilizável para criação e edição

---

### ✏️ Criação e edição de usuário

#### 📝 Formulário reativo

Campos implementados:

* Nome (**obrigatório**)
* E-mail (**obrigatório**)
* CPF (**obrigatório**)
* Telefone (**obrigatório**)
* Tipo de telefone

---

#### ✅ Validações

* Validação individual por campo
* Exibição de mensagens de erro
* Feedback visual ao usuário

---

#### 🚫 Controle de submissão

* Botão de salvar permanece **desabilitado** enquanto o formulário for inválido

---

#### 🔄 Edição de usuário

* Formulário é automaticamente preenchido ao editar
* Permite atualização dos dados existentes

---

## ⚙️ 4.2 Requisitos técnicos atendidos

---

### 🔄 Uso de RxJS

Foram utilizados operadores além de `map` e `tap`, em cenários reais:

* `debounceTime` → controle do input de busca
* `switchMap` → controle de requisições assíncronas
* `catchError` → tratamento de erros

---

### 🧩 Componentes Standalone

* Utilização de **Angular Standalone Components**
* Eliminação da necessidade de `NgModule`
* Estrutura moderna e simplificada

---

### ♻️ Gerenciamento de subscriptions

* Uso de **async pipe** para evitar subscriptions manuais
* Fluxo reativo controlado com RxJS
* Prevenção de **memory leaks**

---

### 🧪 Cobertura de testes

* Testes implementados utilizando **Vitest**
* Cobertura atual:

```bash
Statements: ~76%
Lines: ~79%
Functions: ~50%
```

* Atende ao requisito mínimo de **60% de cobertura**

---

### 📊 Qualidade e organização

* Separação clara de responsabilidades
* Uso de boas práticas de arquitetura Angular
* Código escalável e de fácil manutenção

---
