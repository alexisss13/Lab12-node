// Este módulo simula una base de datos en memoria para el CRUD.
// Se usa en ambos handlers (users y products)

// --- Datos de Usuarios ---
let users = [
    { id: 1, name: "Juan Pérez", email: "juan@example.com", age: 25 },
    { id: 2, name: "Maria García", email: "maria@example.com", age: 32 },
    { id: 3, name: "Carlos López", email: "carlos@example.com", age: 45 },
];
// Contador para asignar IDs automáticamente
let nextUserId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

// --- Datos de Productos ---
let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Teclado Mecánico", price: 50 },
    { id: 4, name: "Monitor 4K", price: 450 },
    { id: 5, name: "Webcam HD", price: 75 },
    { id: 6, name: "Disco Duro Externo", price: 80 }
];

// Exportamos los datos para que puedan ser modificados y accedidos por las rutas
export { users, nextUserId, products };
