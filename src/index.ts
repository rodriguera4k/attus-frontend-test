import { filtrarEPaginar } from "./utils/filtrarEPaginar";

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

const usuarios: Usuario[] = [
  { id: 1, nome: "João", email: "joao@email.com" },
  { id: 2, nome: "Maria", email: "maria@email.com" },
  { id: 3, nome: "José", email: "jose@email.com" },
  { id: 4, nome: "Ana", email: "ana@email.com" },
];

const resultado = filtrarEPaginar<Usuario>(
  usuarios,
  (usuario) => usuario.nome.toLowerCase().includes("jo"),
  { pagina: 1, tamanho: 2 },
);

console.log(resultado);
