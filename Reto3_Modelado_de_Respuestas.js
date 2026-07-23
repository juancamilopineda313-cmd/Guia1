const respuestaAPI = {
    id: 1001,
    fecha: "2026-07-23",
    estado: "Procesando",

    cliente: {
        nombre: "el pepe",
        correo: "elpepeestaencasa@gmail.com"
    },

    items: [
        {
            producto: "Laptop Asus",
            cantidad: 1,
            precioUnitario: 2500000
        },
        {
            producto: "Mouse Ergonómico",
            cantidad: 2,
            precioUnitario: 150000
        }
    ]
};

console.log(respuestaAPI);