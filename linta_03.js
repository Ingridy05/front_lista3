// 1. Pessoa

let pessoa = {
    nome: "Ingridy",
    idade: 20,
    cidade: "São José"
};

console.log(pessoa);

let frasePessoa = `Olá, meu nome é ${pessoa.nome} e tenho ${pessoa.idade} anos`;
console.log(frasePessoa);

pessoa.profissao = {
    cargo: "Dev",
    salario: 3000,
    cargaHoraria: 40
};

delete pessoa.cidade;

console.log(pessoa);


// 2. Livro

// (a) Criar o objeto livro com titulo, ano e autor (objeto dentro)
let livro = {
    titulo: "O Deus que Destrói Sonhos",
    ano: 2020,
    autor: {
        primeiroNome: "Rodrigo",
        sobrenome: "Bibo"
    }
};

// (b) Mostrar o nome completo do autor usando ponto e colchetes
console.log(livro.autor.primeiroNome + " " + livro.autor.sobrenome);
console.log(livro["autor"]["primeiroNome"] + " " + livro["autor"]["sobrenome"]);

// (c) Criar método de citação no padrão (Sobrenome, Ano)
livro.citacao = function() {
    return `(${this.autor.sobrenome}, ${this.ano})`;
};

// (d) Mostrar a citação no console
console.log(livro.citacao());


// 3. Animal

let animal = {
    tipo: "mamífero",
    falar() {
        console.log("O animal faz um som.");
    }
};

let cachorro = Object.create(animal);

cachorro.nome = "Pipoca";

cachorro.falar = function() {
    console.log("O cachorro " + this.nome + " late!!");
};

animal.falar();
cachorro.falar();


// 4. Filme

let filme = {
    titulo: "A Culpa é das Estrelas",
    ano: 2014,
    duracao: { horas: 2, minutos: 5 },
    generos: ["Romance", "Drama"],
    diretor: [
        { nome: "Josh", sobrenome: "Boone" }
    ]
};

function analisarObjeto(obj) {
    let strings = [];
    let numeros = [];
    let arrays = [];
    let objetos = [];

    for (let chave in obj) {
        let valor = obj[chave];

        if (typeof valor === "string") {
            strings.push(chave);
        } else if (typeof valor === "number") {
            numeros.push(chave);
        } else if (Array.isArray(valor)) {
            arrays.push(chave);
        } else if (typeof valor === "object") {
            objetos.push(chave);
        }
    }

    console.log("Strings:", strings);
    console.log("Números:", numeros);
    console.log("Arrays:", arrays);
    console.log("Objetos:", objetos);

    console.log("Qtde Strings:", strings.length);
    console.log("Qtde Números:", numeros.length);
    console.log("Qtde Arrays:", arrays.length);
    console.log("Qtde Objetos:", objetos.length);
}

analisarObjeto(filme);


// 5. População autista

function extrairValores(obj) {
    let resultado = {};
    let lista = obj[0].resultados[0].series;

    for (let item of lista) {
        let estado = item.localidade.nome;
        let valor = item.series[0].valor;

        resultado[estado] = valor;
    }

    return resultado;
}

// Exemplo:
// fetch("data.json").then(r => r.json()).then(dados => console.log(extrairValores(dados)));
