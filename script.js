function calcular() {
    let input = document.getElementById("input").value;

    if ( parseInt(input) == input && !input.toString().includes(".") ) {
        input = parseInt(input)
        let salida = 1;

        for (let i = 1; i <= input; i++) {
            salida *= i;
        }

        document.getElementById("res").innerText = salida;
    }else{
        document.getElementById("res").innerText = "Ingresa un número válido.";
    }
}