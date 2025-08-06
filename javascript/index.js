class Endereco {
    constructor(rua, numero, cidade, estado, cep) {
        this.rua = rua
        this.numero = numero
        this.cidade = cidade
        this.estado = estado
        this.cep = cep
    }

    toString() {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}, CEP: ${this.cep}`
    }
}

class Pessoa {
    constructor(nome, idade, endereco) {
        this.nome = nome
        this.idade = idade
        this.endereco = endereco // Associação com a classe Endereco
    }

    apresentar() {
        console.log(`Nome: ${this.nome}`)
        console.log(`Idade: ${this.idade}`)
        console.log(`Endereço: ${this.endereco.toString()}`)
    }
}

// Exemplo de uso
const endereco1 = new Endereco(
    "Rua das Flores",
    123,
    "Rio de Janeiro",
    "RJ",
    "20000-000"
)
const pessoa1 = new Pessoa("Maria", 30, endereco1)

console.log(pessoa1)
pessoa1.apresentar()
