import { FastifyReply, FastifyRequest } from 'fastify';
import { CreateUserInput } from '../schemas/user.schema.js';

export async function createUser(
    request: FastifyRequest<{ Body: CreateUserInput }>,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    const { email, password, firstName, lastName, roleId } = request.body;

    try {
        const user = await prisma.user.create({
            data: {
                email,
                password,
                firstName,
                lastName,
                role: { connect: { id: roleId } },
            },
            include: { role: true },
        });

        return reply.status(201).send(user);
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ error: 'Failed to create user' });
    }
}

export async function listUsers(request: FastifyRequest, reply: FastifyReply) {
    const { prisma } = request.server;
    const users = await prisma.user.findMany({
        include: { role: true },
    });
    return users;
}
