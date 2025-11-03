// Exercício 07 - Verifica se um número é primo usando do-while
let x = parseInt(prompt("Digite um número inteiro para verificar se é primo:"));
if (isNaN(x) || x < 2) {
  alert("🧾 ANÁLISE\n\n❌ Número inválido para teste de primalidade.");
} else {
  let i = 2;
  let primo = true;
  do {
    if (x % i === 0) { primo = (i === x); break; }
    i++;
  } while (i <= Math.sqrt(x));
  alert("🧾 ANÁLISE\n\n" + (primo ? "✅ É primo." : "❌ Não é primo."));
}
