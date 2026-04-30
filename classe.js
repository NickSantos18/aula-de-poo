// Classe para criar varios Objetos
class aluno {
    constructor (nome, idade){
        // constructor deve ser um metôdo tradicional e 
        // executa automaticamente
        this.nome = nome;
        this.idade = idade;
    }
    estudar = () => console.log (`${this.nome} está estudando e tem ${this.idade} anos`)
}
// criando meus objetos
const dronha = new aluno ("Pedro" , 20);
const kannali = new aluno ("Vitor", 20);

dronha.estudar();
