# 🚀 Attus Frontend Test

Projeto desenvolvido como parte de um teste técnico utilizando **Angular 17+**, com foco em boas práticas, reatividade e organização de código.

---

## 📦 Tecnologias utilizadas

* Angular 17+
* TypeScript
* RxJS
* Angular Standalone Components
* Change Detection Strategy (OnPush)

---

## 📁 Estrutura do projeto

O projeto Angular está localizado dentro da pasta:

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

### ✅ 1. TypeScript e Qualidade de Código

* Refatoração com tipagem forte
* Aplicação de boas práticas (clean code, DRY, encapsulamento)

### ✅ 2. Generics e Tipos Utilitários

* Implementação de função genérica para filtragem e paginação

### ✅ 3. Angular — Change Detection (OnPush)

* Correção de problema de atualização de tela com `ChangeDetectionStrategy.OnPush`
* Uso de `ChangeDetectorRef.markForCheck()` para controle manual da detecção de mudanças

---

## 🧠 Decisões técnicas

* Utilização de **OnPush** para melhorar performance
* Uso de **Standalone Components** (Angular moderno)
* Separação de responsabilidades entre modelo e lógica de negócio
* Tratamento de memory leaks com `unsubscribe`

---

## ⚠️ Observações

* O projeto Angular foi mantido em uma subpasta (`frontend-angular`) para melhor organização das etapas do teste.
* Para execução correta, é necessário rodar os comandos dentro dessa pasta.

---

## 📌 Autor

Desenvolvido por **Rodrigo** 🚀
