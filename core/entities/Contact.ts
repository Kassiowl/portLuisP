export class Contact {
  constructor(
    public id: number | null,
    public nome: string,
    public telefone: string
  ) {
    const partesNome = nome.trim().split(" ");
    if (partesNome.length < 2 || partesNome.some(p => p.length < 3)) {
      throw new Error("Nome deve ter pelo menos duas palavras com 3 letras cada.");
    }
    const telefoneRegex = /^\(\d{2}\)\s\d{5}-\d{4}$/;
    if (!telefoneRegex.test(telefone)) {
      throw new Error(
        "Telefone inválido. Formato aceito: (xx) xxxxx-xxxx"
      );
    }
  }
}
