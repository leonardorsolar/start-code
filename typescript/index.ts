class Endereco {
    rua: string
    numero: number
    cidade: string
    estado: string
    cep: string

    constructor(
        rua: string,
        numero: number,
        cidade: string,
        estado: string,
        cep: string
    ) {
        this.rua = rua
        this.numero = numero
        this.cidade = cidade
        this.estado = estado
        this.cep = cep
    }

    toString(): string {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}, CEP: ${this.cep}`
    }
}

class Pessoa {
    nome: string
    idade: number
    endereco: Endereco

    constructor(nome: string, idade: number, endereco: Endereco) {
        this.nome = nome
        this.idade = idade
        this.endereco = endereco
    }

    apresentar(): void {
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
