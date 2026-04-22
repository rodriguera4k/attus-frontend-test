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