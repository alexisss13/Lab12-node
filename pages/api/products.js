import { products } from './data';

/**
 * Endpoint de API para el listado de Productos con filtros.
 * URL: /api/products
 * * Este handler solo responde al método GET y aplica los filtros de consulta.
 */
export default function handler(req, res) {
    const { method, query } = req;

    if (method !== 'GET') {
        res.setHeader('Allow', ['GET']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    }

    try {
        const { minPrice, maxPrice, name } = query;

        let filteredProducts = products;

        // 1. Aplicar Filtro por Nombre
        if (name) {
            const lowerCaseName = name.toLowerCase();
            filteredProducts = filteredProducts.filter(p =>
                // Filtramos si el nombre del producto incluye la cadena de búsqueda (sin distinción de mayúsculas)
                p.name.toLowerCase().includes(lowerCaseName)
            );
        }

        // 2. Aplicar Filtro por Rango de Precios
        const pMin = parseFloat(minPrice);
        const pMax = parseFloat(maxPrice);

        if (!isNaN(pMin)) {
            filteredProducts = filteredProducts.filter(p => p.price >= pMin);
        }

        if (!isNaN(pMax)) {
            filteredProducts = filteredProducts.filter(p => p.price <= pMax);
        }

        // 3. Retornar los productos filtrados
        return res.status(200).json(filteredProducts);

    } catch (error) {
        // Manejo genérico de errores
        return res.status(500).json({ message: "Error al procesar la solicitud GET con filtros.", error: error.message });
    }
}
