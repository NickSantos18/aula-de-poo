class pessoas {
    constructor(nome,){
        this.nome = nome;

    }
    apresentar = () => console.log(`Olá, eu sou ${this.nome}`)
}
class aluno extends pessoas {
    apresentar = () => console.log(`Oi eu sou um aluno, e meu nome é${this.nome}`)
}
class professor extends pessoas {
    apresentar = () => console.log(`Oi eu sou um professor , e meu nome é${this.nome}`)
}

// criando objetos 
const kadooka = new pessoas ("Enzo Kadooka")
const mago = new professor ("Raul Porto Lopes") 

kadooka.apresentar();
mago.apresentar();
