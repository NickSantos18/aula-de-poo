// Abstração criar um modelo base, evitando criação de objetos desnecessario

class pessoa{
    constructor(nome){
        if(this.constructor === pessoa ){
            throw new Error("Não podemos criar um objeto de pessoa diretamente")
        }
        this.nome = nome;
    };
}
class aluno extends pessoa {}
const aosao = new pessoa
const rafael = new aluno ("Rafael");
console.log(rafael.nome);