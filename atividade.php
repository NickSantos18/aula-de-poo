<?php

class Pessoas {
    private $num; // Campo privado
    public $nome;
    public $salario;
    public $cargo;

    public function __construct($nome, $salario, $cargo, $num) {
        $this->nome = $nome;
        $this->salario = $salario;
        $this->cargo = $cargo;
        $this->num = $num;
    }

    // Método para ler o número privado
    public function verNum() {
        return $this->num;
    }

    // Método base que será sobrescrito
    public function estudar() {
        echo "Estudando...\n";
    }
}

class Aluno extends Pessoas {
    public function estudar() {
        echo "Oi, eu sou o {$this->nome} estou fazendo uma pesquisa, preciso saber o seu nome, cargo e seu salario\n";
    }
}

class Professor extends Pessoas {
    public function estudar() {
        echo "Eu sou o {$this->nome}, trabalho como {$this->cargo} e ganho R$ {$this->salario}\n";
    }
}

class Matematico extends Pessoas {
    public function estudar() {
        echo "Eu sou o {$this->nome}, trabalho como {$this->cargo} e só falo meu salário se responder quanto é 1+1?\n";
    }
}

class Certeiro extends Pessoas {
    // Ajustado para receber os parâmetros na ordem da classe pai
    public function estudar() {
        echo "meus parabens meu lindo meu salario é de {$this->salario}\n";
    }
}

class Funcionario extends Pessoas {
    public function estudar() {
        echo "Eu sou o {$this->nome}, sou {$this->cargo} e meu salário é R$ {$this->salario}\n";
    }
}

class Diretor extends Pessoas {
    public function estudar() {
        echo "Eu sou o {$this->nome}, meu cargo no Senai é {$this->cargo} e ganho R$ {$this->salario}\n";
    }
}

// --- Execução ---

// Instanciando (Nome, Salario, Cargo, Num)
$enzo = new Aluno("Enzo Avanze", 0, "Aluno", 2);
$mago = new Professor("Raul Porto", 5000, "Professor", 0);
$dronha = new Funcionario("Pedro de Oliveira", 800, "Funcionario", 0);
$eroino = new Diretor("Eroino Silva", 1000000, "Diretor", 0);
$marcus = new Matematico("Marcos Alves", 0, "Coordenador", 0);
$matica = new Certeiro("Matica", 10000, "Especialista", 0);

$enzo->estudar();
$mago->estudar();
$marcus->estudar();

// Tentando acessar propriedade privada diretamente (resultará em erro ou null dependendo da config)
echo @$enzo->num . "\n"; 

echo "Ué é " . $enzo->verNum() . "\n";

$matica->estudar();
$dronha->estudar();
$eroino->estudar();