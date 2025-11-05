import { users, nextUserId } from './data';

// Variable de utilidad para incrementar el ID en el mismo scope de Pages Router
let currentNextUserId = nextUserId;

/**
 * Endpoint de API para el CRUD de Usuarios usando Pages Router.
 * URL: /api/users
 * * Se utiliza un switch para manejar los diferentes métodos HTTP (GET, POST, PUT, DELETE).
 */
export default function handler(req, res) {
    const { method, query, body } = req;

    switch (method) {
        // ====================================================================
        // GET: Listar todos los usuarios
        // URL: GET /api/users
        // ====================================================================
        case 'GET':
            // Retorna todos los usuarios del array en memoria
            return res.status(200).json(users);

        // ====================================================================
        // POST: Crear un nuevo usuario
        // URL: POST /api/users
        // Body: { "name": "...", "email": "...", "age": ... }
        // ====================================================================
        case 'POST':
            const { name, email, age } = body;

            // Validación básica de campos requeridos
            if (!name || !email || !age) {
                return res.status(400).json({ message: "El nombre, email y edad son campos requeridos." });
            }

            const newId = currentNextUserId++;
            const newUser = {
                id: newId,
                name,
                email,
                age: parseInt(age),
            };

            users.push(newUser);

            // Respuesta con el nuevo recurso creado y estado 201 (Created)
            return res.status(201).json(newUser);

        // ====================================================================
        // PUT: Actualizar un usuario por su ID (actualización parcial)
        // URL: PUT /api/users?id=1
        // Body: { "email": "nuevo@example.com", "age": 30 }
        // ====================================================================
        case 'PUT':
            const idToUpdate = parseInt(query.id);

            if (isNaN(idToUpdate)) {
                return res.status(400).json({ message: "Se requiere un parámetro 'id' válido en la consulta (e.g., /api/users?id=1)." });
            }

            const userIndex = users.findIndex(u => u.id === idToUpdate);

            // Manejo de error: ID no encontrado
            if (userIndex === -1) {
                return res.status(404).json({ message: `Usuario con ID ${idToUpdate} no encontrado.` });
            }

            let userToUpdate = users[userIndex];

            // Lógica de actualización parcial (permite actualizar solo campos específicos)
            if (body.name !== undefined) userToUpdate.name = body.name;
            if (body.email !== undefined) userToUpdate.email = body.email;
            if (body.age !== undefined) userToUpdate.age = parseInt(body.age);
            
            users[userIndex] = userToUpdate; // Actualizamos (aunque es por referencia)

            return res.status(200).json(userToUpdate);

        // ====================================================================
        // DELETE: Eliminar un usuario por su ID
        // URL: DELETE /api/users?id=1
        // ====================================================================
        case 'DELETE':
            const idToDelete = parseInt(query.id);

            if (isNaN(idToDelete)) {
                return res.status(400).json({ message: "Se requiere un parámetro 'id' válido en la consulta." });
            }

            const initialLength = users.length;
            // Filtramos el array, eliminando el usuario con el ID especificado
            const newUsers = users.filter(u => u.id !== idToDelete);
            
            if (newUsers.length === initialLength) {
                // Si la longitud no cambió, el ID no existía
                return res.status(404).json({ message: `Usuario con ID ${idToDelete} no encontrado para eliminar.` });
            }

            // Actualizamos la referencia global de users (esto es clave en pages/api/data.js)
            users.splice(0, users.length, ...newUsers);
            
            return res.status(200).json({ message: `Usuario con ID ${idToDelete} eliminado exitosamente.` });

        // ====================================================================
        // Default: Manejar métodos no permitidos
        // ====================================================================
        default:
            res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
            return res.status(405).end(`Method ${method} Not Allowed`);
    }
}
