import fp from 'fastify-plugin';
import { PrismaClient } from '@prisma/client';
const prismaPlugin = async (fastify, options) => {
    const prisma = new PrismaClient({
        log: ['query', 'info', 'warn', 'error'],
    });
    await prisma.$connect();
    fastify.decorate('prisma', prisma);
    fastify.addHook('onClose', async (server) => {
        await server.prisma.$disconnect();
    });
};
export default fp(prismaPlugin);
