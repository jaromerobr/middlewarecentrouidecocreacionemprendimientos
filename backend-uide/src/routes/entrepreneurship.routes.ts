import { FastifyInstance } from 'fastify';
import { createEntrepreneurship, listByCategories } from '../controllers/entrepreneurship.controller.js';
import { createEntrepreneurshipSchema } from '../schemas/entrepreneurship.schema.js';

export default async function entrepreneurshipRoutes(app: FastifyInstance) {
    app.post('/', {
        schema: {
            tags: ['entrepreneurships'],
            description: 'Registrar un nuevo emprendimiento en el sistema',
            summary: 'Crear emprendimiento',
            body: createEntrepreneurshipSchema,
            response: {
                201: {
                    description: 'Emprendimiento creado exitosamente',
                    type: 'object',
                    properties: {
                        id: { type: 'number' },
                        name: { type: 'string' },
                        description: { type: 'string' },
                    },
                },
            },
        },
    }, createEntrepreneurship);

    app.get('/grouped', {
        schema: {
            tags: ['entrepreneurships'],
            description: 'Obtener emprendimientos agrupados por categoría usando ES2025 Object.groupBy',
            summary: 'Emprendimientos agrupados',
            response: {
                200: {
                    description: 'Emprendimientos organizados por categoría',
                    type: 'object',
                },
            },
        },
    }, listByCategories);
}
