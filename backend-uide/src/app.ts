import fastify from 'fastify';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import prismaPlugin from './plugins/prisma.js';
import userRoutes from './routes/user.routes.js';
import entrepreneurshipRoutes from './routes/entrepreneurship.routes.js';

export async function buildApp() {
    const app = fastify({
        logger: true,
    });

    // Register Plugins
    await app.register(cors, {
        origin: '*', // TODO: Restrict in production
    });

    // Swagger Configuration
    await app.register(swagger, {
        openapi: {
            info: {
                title: 'API Centro UIDE',
                description: 'Sistema de Apoyo y Co-creación de Emprendimientos - Universidad Internacional del Ecuador',
                version: '1.0.0',
            },
            servers: [
                { url: 'http://localhost:3000', description: 'Desarrollo Local' },
            ],
            tags: [
                { name: 'health', description: 'Health checks del sistema' },
                { name: 'users', description: 'Gestión de usuarios y roles' },
                { name: 'entrepreneurships', description: 'Gestión de emprendimientos' },
            ],
        },
    });

    await app.register(swaggerUi, {
        routePrefix: '/documentation',
        uiConfig: {
            docExpansion: 'list',
            deepLinking: true,
        },
        staticCSP: true,
    });

    await app.register(prismaPlugin);

    // Zod Validation Setup
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    // Register Routes
    await app.register(userRoutes, { prefix: '/users' });
    await app.register(entrepreneurshipRoutes, { prefix: '/entrepreneurships' });

    // Welcome Page (Root endpoint)
    app.get('/', async (request, reply) => {
        reply.type('text/html');
        return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Centro UIDE</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #333;
        }
        .container {
            background: white;
            border-radius: 20px;
            padding: 3rem;
            max-width: 800px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        h1 {
            color: #667eea;
            margin-bottom: 1rem;
            font-size: 2.5rem;
        }
        .subtitle {
            color: #666;
            margin-bottom: 2rem;
            font-size: 1.1rem;
        }
        .endpoint {
            background: #f8f9fa;
            padding: 1rem;
            margin: 0.5rem 0;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        }
        .method {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            font-weight: bold;
            font-size: 0.85rem;
            margin-right: 0.5rem;
        }
        .get { background: #28a745; color: white; }
        .post { background: #007bff; color: white; }
        code {
            background: #e9ecef;
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            font-family: 'Courier New', monospace;
        }
        .status {
            display: inline-block;
            background: #28a745;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            margin-top: 1rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 API Centro UIDE</h1>
        <p class="subtitle">Sistema de Apoyo y Co-creación de Emprendimientos</p>
        <div class="status">✅ Servidor Activo</div>
        
        <h2 style="margin-top: 2rem; color: #764ba2;">Endpoints Disponibles:</h2>
        
        <div class="endpoint">
            <span class="method get">GET</span>
            <code>/health</code> - Health check del servidor
        </div>
        
        <div class="endpoint">
            <span class="method get">GET</span>
            <code>/users</code> - Listar usuarios
        </div>
        
        <div class="endpoint">
            <span class="method post">POST</span>
            <code>/users</code> - Crear nuevo usuario
        </div>
        
        <div class="endpoint">
            <span class="method post">POST</span>
            <code>/entrepreneurships</code> - Crear emprendimiento
        </div>
        
        <div class="endpoint">
            <span class="method get">GET</span>
            <code>/entrepreneurships/grouped</code> - Emprendimientos agrupados por categoría
        </div>
        
        <p style="margin-top: 2rem; color: #666; font-size: 0.9rem;">
            💡 <strong>Tip:</strong> Usa Postman, Thunder Client o curl para probar los endpoints.
        </p>
    </div>
</body>
</html>
    `;
    });

    // Health Check
    app.get('/health', {
        schema: {
            tags: ['health'],
            description: 'Verificar el estado del servidor y la conexión a la base de datos',
            summary: 'Health check',
            response: {
                200: {
                    description: 'Servidor funcionando correctamente',
                    type: 'object',
                    properties: {
                        status: { type: 'string' },
                        timestamp: { type: 'string' },
                    },
                },
            },
        },
    }, async () => {
        return { status: 'ok', timestamp: new Date().toISOString() };
    });

    return app;
}
