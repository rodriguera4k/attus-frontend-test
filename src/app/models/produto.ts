export class Produto {
  constructor(
    public readonly id: number,
    public descricao: string,
    public quantidadeEstoque: number,
  ) {}

  temEstoque(): boolean {
    return this.quantidadeEstoque > 0;
  }
}
