# 🚀 Attus Frontend Test

Projeto desenvolvido como parte de um teste técnico utilizando **Angular 17+**, com foco em boas práticas, reatividade, organização de código e qualidade.

---

## 📦 Tecnologias utilizadas

* Angular 17+
* TypeScript
* RxJS
* NgRx (Gerenciamento de estado)
* Angular Standalone Components
* Change Detection Strategy (OnPush)
* Vitest (Testes)

---

## 📄 Documentação da Avaliação

As respostas descritivas da avaliação (itens teóricos e explicações técnicas) estão organizadas na pasta:

📁 `docs/`

Nela você encontrará:

- Refatoração e boas práticas em TypeScript (1.1)
- Generics e Tipagem (1.2)
- Change Detection e OnPush (2.1)
- RxJS (2.2 e 2.3)
- Performance (2.4)
- Gerenciamento de estado (3.x)
- Descrição da implementação da aplicação (4.x)

👉 A documentação foi separada do código para melhor organização e legibilidade.

---

## 📁 Estrutura do projeto

Os testes em TypeScript estão na raiz do projeto, já o projeto Angular está localizado dentro da pasta:

```bash
frontend-angular/
```

---

## ▶️ Como executar o projeto

### 1. Acesse a pasta do projeto Angular

```bash
cd frontend-angular
```

---

### 2. Instale as dependências

```bash
npm install
```

---

### 3. Execute a aplicação

```bash
ng serve
```

---

### 4. Acesse no navegador

```bash
http://localhost:4200
```

---

## 🧪 Funcionalidades implementadas

---

### ✅ 1. TypeScript e Qualidade de Código

* Refatoração com tipagem forte
* Aplicação de boas práticas (Clean Code, DRY, encapsulamento)
* Remoção de `any` e uso de tipagem explícita

---

### ✅ 2. Generics e Tipos Utilitários

* Implementação de função genérica para filtragem e paginação
* Reutilização de lógica com segurança de tipos

---

### ✅ 3. Angular — Change Detection (OnPush)

* Correção de problema de atualização de tela com `OnPush`
* Uso de `ChangeDetectorRef.markForCheck()`
* Controle manual da detecção de mudanças

---

### ✅ 4. Listagem de Usuários (Angular)

#### 📋 Listagem

* Exibição de usuários em formato de cards
* Campos exibidos:

  * Nome
  * E-mail
* Botão de edição

---

#### 🔍 Filtro com debounce

* Filtro por nome
* Delay de **300ms**
* Implementado com RxJS (`debounceTime`, `switchMap`)

---

#### ⏳ Estados da aplicação

* 🔄 Loading durante requisições
* ❌ Tratamento de erro
* ✅ Renderização após sucesso

---

#### ➕ Cadastro e edição

* Modal reutilizável
* Criação e edição de usuários
* Preenchimento automático ao editar

---

#### 📝 Formulário reativo

Campos:

* Nome (obrigatório)
* E-mail (obrigatório)
* CPF (obrigatório)
* Telefone (obrigatório)
* Tipo de telefone

Validações:

* Mensagens de erro por campo
* Botão desabilitado quando inválido

---

## ⚙️ Requisitos Técnicos Atendidos

### 🔄 RxJS

Uso de operadores reais:

* `debounceTime`
* `switchMap`
* `catchError`

---

### 🧩 NgRx (Gerenciamento de estado)

Implementação completa com:

#### Actions

* `loadUsers`
* `loadUsersSuccess`
* `loadUsersFailure`
* `addUser`
* `updateUser`
* `setFilter`

---

#### State

```ts
export interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  filter: string;
}
```

---

#### Reducer

Responsável por:

* Controle de loading
* Atualização da lista
* Tratamento de erro
* Inclusão e edição de usuários

---

#### Selectors

* `selectUsers`
* `selectLoading`
* `selectError`
* `selectFilteredUsers`

---

### 🧱 Componentes Standalone

* Utilização de `standalone: true`
* Sem uso de módulos (`NgModule`)

---

### ♻️ Gerenciamento de memória

* Uso de `async pipe`
* Uso de RxJS para controle de fluxo
* Evita memory leaks

---

### 🧪 Testes

Testes implementados com **Vitest**:

* Testes de reducer
* Testes de service
* Testes de selectors

📊 Cobertura:

* ~76% de coverage total
* Atende o requisito mínimo de 60%

---

## 🧠 Decisões técnicas

* Uso de **OnPush** para melhor performance
* Adoção de **NgRx** para estado global
* Uso de **RxJS** para controle assíncrono
* Arquitetura baseada em separação de responsabilidades
* Código orientado a escalabilidade

---

## ⚠️ Observações

* O projeto Angular foi mantido em uma subpasta (`frontend-angular`)
* Todos os comandos devem ser executados dentro dessa pasta

---

## 📌 Autor

Desenvolvido por **Rodrigo** 🚀
