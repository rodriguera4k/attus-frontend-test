import { Pagina, PaginaParams } from "../types/pagination";

export function filtrarEPaginar<T>(
  data: T[],
  filterFn: (item: T) => boolean,
  params: PaginaParams,
): Pagina<T> {
  const { pagina, tamanho } = params;

  if (pagina < 1 || tamanho < 1) {
    throw new Error("Parâmetros de paginação inválidos");
  }

  const dadosFiltrados = data.filter(filterFn);
  const total = dadosFiltrados.length;

  const inicio = (pagina - 1) * tamanho;
  const fim = inicio + tamanho;

  const itens = dadosFiltrados.slice(inicio, fim);

  return {
    itens,
    total,
    pagina,
    tamanho,
  };
}
