export async function createEntrepreneurship(request, reply) {
    const { prisma } = request.server;
    const { name, description, ownerId, categoryId } = request.body;
    const entrepreneurship = await prisma.entrepreneurship.create({
        data: {
            name,
            description,
            owner: { connect: { id: ownerId } },
            category: { connect: { id: categoryId } },
        },
    });
    return reply.status(201).send(entrepreneurship);
}
export async function listByCategories(request, reply) {
    const { prisma } = request.server;
    const entrepreneurships = await prisma.entrepreneurship.findMany({
        include: { category: true },
    });
    // ES2025 Feature: Object.groupBy
    const grouped = Object.groupBy(entrepreneurships, (e) => e.category.name);
    return grouped;
}
