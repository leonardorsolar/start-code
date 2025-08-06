
class Endereco:
    def __init__(self, rua, numero, cidade, estado, cep):
        self.rua = rua
        self.numero = numero
        self.cidade = cidade
        self.estado = estado
        self.cep = cep

    def __str__(self):
        return f"{self.rua}, {self.numero} - {self.cidade}/{self.estado}, CEP: {self.cep}"


class Pessoa:
    def __init__(self, nome, idade, endereco):
        self.nome = nome
        self.idade = idade
        self.endereco = endereco  # Associação com a classe Endereco

    def apresentar(self):
        print(f"Nome: {self.nome}")
        print(f"Idade: {self.idade}")
        print(f"Endereço: {self.endereco}")


# Exemplo de uso
endereco1 = Endereco("Rua das Flores", 123, "Rio de Janeiro", "RJ", "20000-000")
pessoa1 = Pessoa("Maria", 30, endereco1)

print(pessoa1)
pessoa1.apresentar()
