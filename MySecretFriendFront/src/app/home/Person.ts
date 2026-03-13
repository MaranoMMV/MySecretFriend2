export class Person{
  id: string;
  nome: string;
  sobrenome: string;
  email: string;
  // listaDeDesejos: string[]

  constructor(id: string, nome: string, sobrenome: string, email: string) {
    this.id = id;
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.email = email;
  }
}
