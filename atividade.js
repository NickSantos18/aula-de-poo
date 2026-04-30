class Pessoas {
    #num; // Campo privado
    constructor(nome, salario, cargo, num) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
        this.#num = num; // Agora o num vem do argumento
    }
    
    // Método para ler o número privado
    verNum = () => this.#num;
}

class Aluno extends Pessoas {
    // Unifiquei o comportamento do aluno
    estudar = () => {
        console.log(`Oi, eu sou o ${this.nome} estou fazendo uma pesquisa, preciso saber o seu nome, cargo e seu salario`);
    }
}

class Professor extends Pessoas {
    estudar = () => console.log(`Eu sou o ${this.nome}, trabalho como ${this.cargo} e ganho R$ ${this.salario}`);
}

class Matematico extends Pessoas {
    estudar = () => console.log(`Eu sou o ${this.nome}, trabalho como ${this.cargo} e só falo meu salário se responder quanto é 1+1?`);
}
class certeiro extends Pessoas {
    estudar = () => console.log(`meus parabens meu lindo meu salario é de ${this.salario}`);
}

class Funcionario extends Pessoas {
    estudar = () => console.log(`Eu sou o ${this.nome}, sou ${this.cargo} e meu salário é R$ ${this.salario}`);
}

class Diretor extends Pessoas {
    estudar = () => console.log(`Eu sou o ${this.nome}, meu cargo no Senai é ${this.cargo} e ganho R$ ${this.salario}`);
}

// Instanciando corretamente seguindo a ordem: (nome, salario, cargo, num)
const enzo = new Aluno("Enzo Avanze", 0, "Aluno", 2); 
const mago = new Professor("Raul Porto", 5000, "Professor", 0);
const dronha = new Funcionario("Pedro de Oliveira", 800, "Funcionario", 0);
const eroino = new Diretor("Eroino Silva", 1000000, "Diretor", 0);
const marcus = new Matematico("Marcos Alves", 0 , "Coordenador", 0);
const matica = new certeiro(0 ,"10000")

// Execução
enzo.estudar();
mago.estudar();
marcus.estudar();
console.log(enzo.num)
console.log(`Ué é ${enzo.verNum()}`);
matica.estudar();
dronha.estudar();
eroino.estudar();

