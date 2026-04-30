Este README fornece uma visão geral dos conceitos de **Programação Orientada a Objetos (POO)** aplicados nos arquivos fornecidos, utilizando tanto **JavaScript** quanto **PHP**. O projeto é uma excelente base para entender como estruturar código de forma modular e reutilizável.

---

# 🚀 Guia de Estudos: Programação Orientada a Objetos (POO)

Este repositório contém exemplos práticos dos quatro pilares da POO, além de conceitos fundamentais como classes e objetos.

## 📚 Conceitos Abordados

### 1. Classe e Objeto
* **Classe**: O "molde" ou planta para criar algo. (`classe.js`)
* **Objeto**: A instância real do molde. (`objeto.js`)
    * *Nota:* No arquivo `objeto.js`, há uma demonstração de como o uso de **Arrow Functions** pode afetar o escopo do `this` em objetos literais.

### 2. Encapsulamento
Oculta detalhes internos de um objeto para proteger os dados. 
* **JavaScript**: Utiliza o prefixo `#` para tornar atributos privados. (`encapsulamento.js`)
* **PHP**: Utiliza a palavra-chave `private`. (`atividade.php`)

### 3. Herança
Permite que uma classe (filha) herde atributos e métodos de outra (pai/base).
* Exemplo: `aluno` e `professor` herdam de `pessoa`. (`herança.js`)

### 4. Polimorfismo
A capacidade de um método ter comportamentos diferentes em classes diferentes, mesmo tendo o mesmo nome.
* Exemplo: O método `apresentar()` ou `estudar()` comporta-se de forma única em cada subclasse. (`polimorfismo.js` e `atividade.js`)

### 5. Abstração
Criação de classes "base" que não devem ser instanciadas diretamente, servindo apenas como modelo.
* No arquivo `abstração.js`, é lançada uma exceção se alguém tentar dar um `new pessoa()`.

---

## 📂 Estrutura de Arquivos

| Arquivo | Descrição | Tecnologia |
| :--- | :--- | :--- |
| `objeto.js` | Criação manual de objetos e escopo do `this`. | JavaScript |
| `classe.js` | Definição de classes e construtores. | JavaScript |
| `encapsulamento.js` | Uso de atributos privados (`#`). | JavaScript |
| `herança.js` | Extensão de classes e reutilização de código. | JavaScript |
| `polimorfismo.js` | Sobrescrita de métodos da classe pai. | JavaScript |
| `abstração.js` | Proteção de classe base contra instanciação. | JavaScript |
| `atividade.js` | Exercício integrando todos os conceitos. | JavaScript |
| `atividade.php` | Versão em PHP demonstrando os mesmos conceitos de POO. | PHP |

---

## 📝 Observações Importantes
No arquivo `atividade.js`, note que o **Encapsulamento** é testado ao tentar acessar `console.log(enzo.num)`. O resultado será `undefined`, pois o atributo é privado, sendo acessível apenas através do método `verNum()`.
