/**
 * PROGRAMA DE FORMACIÓN: Análisis y Desarrollo de Software (ADSO)
 * FICHA: 228118 | GUÍA DE APRENDIZAJE N° 2
 * ENTREGABLE: backend_logic.js
 * APRENDIZ: Juan Pineda
 * DOMINIO DEL PROYECTO: FACTURAS
 */

// 1. Colección de Facturas (6 registros)
const registros = [
  { id: "FAC-101", cliente: "Tech Solutions", monto: 4500000, estado: "Pagada" },
  { id: "FAC-102", cliente: "Logística Norte", monto: 1200000, estado: "Pendiente" },
  { id: "FAC-103", cliente: "Sistemas R&M", monto: 850000, estado: "Pagada" },
  { id: "FAC-104", cliente: "Distribuidora E", monto: 3100000, estado: "Anulada" },
  { id: "FAC-105", cliente: "Servicios Cloud", monto: 950000, estado: "Pendiente" },
  { id: "FAC-106", cliente: "Inversiones ADSO", monto: 5400000, estado: "Pagada" }
];

// 2. Funciones Backend
const facturasPagadas = (data) =>
  data.filter(f => f.estado === "Pagada");

const buscarFactura = (data, id) =>
  data.find(f => f.id === id);

const resumenClientes = (data) =>
  data.map(f => f.cliente);

// 3. Salida organizada en la terminal

console.log("==========================================");
console.log(" SISTEMA DE ANÁLISIS BACKEND (SENA ADSO)");
console.log("==========================================");
console.log("Servidor ejecutado exitosamente por: Juan Pineda");

console.log("\n=== FACTURAS PAGADAS ===");
console.log(facturasPagadas(registros));

console.log("\n=== BÚSQUEDA DE FACTURA FAC-103 ===");
console.log(buscarFactura(registros, "FAC-103"));

console.log("\n=== LISTADO DE CLIENTES ===");
console.log(resumenClientes(registros));

console.log("\n=== TOTAL DE FACTURAS ===");
console.log(registros.length);

console.log("\nProceso finalizado correctamente.");