function calcularIVA(precioBase, iva = 19) {
    const valorIVA = precioBase * (iva / 100);
    const precioTotal = precioBase + valorIVA;

    return {
        precioBase,
        valorIVA,
        precioTotal
    };
}

const resultado = calcularIVA(1500000);

console.log(resultado);