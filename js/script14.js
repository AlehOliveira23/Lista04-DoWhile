// Exercício 14 - Fatorial de um número inteiro usando do-while

let f = parseInt(prompt("Digite um número inteiro não negativo para calcular o fatorial:"));

if (isNaN(f) || f < 0) {
  alert("⚠️ Número inválido! Digite um número inteiro positivo ou zero.");
} else {
  let resultado = 1;
  let contador = f;

  if (f === 0) {
    resultado = 1;
  } else {
    do {
      resultado *= contador;
      contador--;
    } while (contador > 0);
  }

  alert(`📏 CÁLCULO\n\n📌 ${f}! = ${resultado}`);
}
