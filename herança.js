// classe base
class pessoa {
    
    constructor (nome, idade){
        this.nome = nome;
        this.idade = idade;
    };

    apresentar = () => console.log(`Olá, sou ${this.nome} e tenho ${this.idade} anos`)
}
// classe aluno herda de pessoas 
class aluno extends pessoa{
    estudar = () => console.log (`${this.nome} está estudando`);
}
// class professor esta ensinando

class professor extends pessoa{
    ensina = () => console.log (`O professor ${this.nome} está beijando `)
}

// Criando Objetos / Atributos
const enzo = new aluno ("Enzo Avanze", 67);
const namorada = new professor ("Maria quase Avanze", 21) ;


enzo.apresentar()
enzo.estudar()
namorada.apresentar()
namorada.ensina()