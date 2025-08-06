public class Main {
    public static void main(String[] args) {
        Endereco endereco = new Endereco("Rua das Flores", 123, "Rio de Janeiro", "RJ", "20000-000");
        Pessoa pessoa = new Pessoa("Maria", 30, endereco);

        System.out.println(pessoa); // Exibe a referência do objeto
        pessoa.apresentar(); // Exibe os dados de forma formatada
    }
}
