// Criando um objeto de aluno manualmente
const aluno ={
    nome:"Avanze",
    idade:67,

 // Função completa

// estudar:function(){
//     console.log(`${this.nome} está estudando`);
// }
    estudar: () => console.log(`${this.nome} está estudando`)
};
console.log(aluno.nome)
aluno.estudar();

// 