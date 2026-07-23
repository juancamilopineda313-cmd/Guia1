const productos = [
    { id: 101, nombre: "Laptop Asus", categoria: "Tecnología", precio: 2500000, stock: 5 },
    { id: 102, nombre: "Teclado Mecánico", categoria: "Accesorios", precio: 300000, stock: 0 },
    { id: 103, nombre: "Monitor LG 24'", categoria: "Tecnología", precio: 850000, stock: 12 },
    { id: 104, nombre: "Mouse Ergonómico", categoria: "Accesorios", precio: 150000, stock: 8 }
];

// 1. Productos de tecnología con stock
const disponibles = productos.filter(
    producto => producto.stock > 0 && producto.categoria === "Tecnología"
);

console.log(disponibles);

// 2. Buscar producto con ID 102
const producto102 = productos.find(
    producto => producto.id === 102
);

console.log(producto102);

// 3. Obtener nombres en mayúsculas
const nombres = productos.map(
    producto => producto.nombre.toUpperCase()
);

console.log(nombres);