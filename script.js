function convertir() {
  let input = document.getElementById('celsius').value;
  let resultado = document.getElementById('resultado');

  if (isNaN(input) || input.trim() === "") {
    alert("Por favor, ingresa un número válido.");
    resultado.innerHTML = "";
    return;
  }

  let celsius = parseFloat(input);
  let kelvin = (celsius + 273.15).toFixed(2);
  let fahrenheit = ((celsius * 9/5) + 32).toFixed(1);

  resultado.innerHTML = `Grados Kelvin: ${kelvin}<br>Grados Fahrenheit: ${fahrenheit}`;

  console.log("Grados Kelvin:", kelvin);
  console.log("Grados Fahrenheit:", fahrenheit);
}
