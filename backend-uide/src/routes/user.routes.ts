import { FastifyInstance } from 'fastify';
import { createUser, listUsers } from '../controllers/user.controller.js';
import { createUserSchema } from '../schemas/user.schema.js';

export default async function userRoutes(app: FastifyInstance) {
    app.post('/', {
        schema: {
            tags: ['users'],
            description: 'Crear un nuevo usuario en el sistema',
            summary: 'Crear usuario',
            body: createUserSchema,
            response: {
                201: {
                    description: 'Usuario creado exitosamente',
                    type: 'object',
                    properties: {
                        id: { type: 'number' },
                        email: { type: 'string' },
                        firstName: { type: 'string' },
                        lastName: { type: 'string' },
                    },
                },
            },
        },
    }, createUser);

    app.get('/', {
        schema: {
            tags: ['users'],
            description: 'Obtener lista de todos los usuarios registrados',
            summary: 'Listar usuarios',
            response: {
                200: {
                    description: 'Lista de usuarios',
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number' },
                            email: { type: 'string' },
                            firstName: { type: 'string' },
                            lastName: { type: 'string' },
                        },
                    },
                },
            },
        },
    }, listUsers);
}
