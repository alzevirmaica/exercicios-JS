function stringPalindromo(palavra) {
  const palindromo = palavra.split("").reverse().join("") === palavra;

  if (palindromo) {
    return `A palavra ${palavra} é um palíndromo`;
  } else {
    return `A A palavra ${palavra} não é um palíndromo`;
  }
}

const palavra = "Ana";

console.log(stringPalindromo(palavra.toLocaleLowerCase()));
