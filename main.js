
class Pessoa {
    constructor(nome) {
        this.nome = nome;
    }
}

class Aluno extends Pessoa {
    constructor(nome, nota) {
        super(nome);
        this.nota = nota;
    }
}

const listaDeAlunos = [
    new Aluno('Gui', 10),
    new Aluno('Gabriel', 10),
    new Aluno('Tteuw', 8),
    new Aluno('Alanzoka', 9),
    new Aluno('Eren', 5),
    new Aluno('Armin', 10),
    new Aluno('Mikasa', 2)
];

function filtrarAlunosAprovados(alunos, notaMinima = 6) {
    return alunos.filter(aluno => aluno.nota >= notaMinima);
}

const alunosAprovados = filtrarAlunosAprovados(listaDeAlunos);
console.log('Alunos com nota >= 6:', alunosAprovados);