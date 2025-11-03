// Exercício 09 - Média das idades de 5 pessoas usando do-while
let c = 1;
let somaId = 0;
do {
  let nome = prompt(`Digite o nome da pessoa ${c}:`);
  let idade = parseInt(prompt(`Digite a idade de ${nome}:`));
  if (!isNaN(idade)) somaId += idade;
  else alert("⚠️ Idade inválida, contado como 0.");
  c++;
} while (c <= 5);
let mediaId = somaId / 5;
alert(`📊 MÉDIA DAS IDADES (do-while)\n\n✅ Média: ${mediaId.toFixed(2)}`);
