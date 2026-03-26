function calcularPagamento() {
  let valor = Number(document.getElementById("valorCompra").value);
  let forma = document.getElementById("formaPagamento").value;
  let resultado = document.getElementById("resultado");

  if (isNaN(valor) || valor <= 0) {
    resultado.textContent = "Digite um valor válido!";
    resultado.style.color = "red";
    return;
  }

  let valorFinal;

  switch (forma) {
    case "dinheiro":
      valorFinal = valor * 0.9; // 10% de desconto
      break;
    case "debito":
      valorFinal = valor * 0.95; // 5% de desconto
      break;
    case "credito":
      valorFinal = valor; // sem desconto
      break;
  }

  valorFinal = valorFinal.toFixed(2);
  resultado.textContent = "Valor final a pagar: R$ " + valorFinal;
  resultado.style.color = "#333";
}