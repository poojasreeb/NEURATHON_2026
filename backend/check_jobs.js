const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const jobs = await prisma.job.findMany({
        include: { company: true }
    });
    console.log('Jobs in DB:');
    console.table(jobs.map(j => ({
        id: j.id,
        title: j.title,
        status: j.status,
        company: j.company?.name
    })));
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
