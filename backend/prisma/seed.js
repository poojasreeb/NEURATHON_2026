const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    console.log('Cleaning database...');
    await prisma.application.deleteMany();
    await prisma.job.deleteMany();
    await prisma.company.deleteMany();
    await prisma.user.deleteMany();

    console.log('Seeding brand new data...');

    // 1. Create a Student
    const studentPassword = await bcrypt.hash('student123', 10);
    const student = await prisma.user.create({
        data: {
            email: 'student@example.com',
            password: studentPassword,
            name: 'Test Student',
            role: 'STUDENT'
        }
    });

    // 2. Create an Employer
    const employerPassword = await bcrypt.hash('employer123', 10);
    const employer = await prisma.user.create({
        data: {
            email: 'employer@example.com',
            password: employerPassword,
            name: 'HR Manager',
            role: 'EMPLOYER'
        }
    });

    // 3. Create a Company for the Employer
    const company = await prisma.company.create({
        data: {
            name: 'Tech Innovators',
            gstin: '22AAAAA0000A1Z5',
            officialEmail: 'hr@techinnovators.com',
            website: 'https://techinnovators.com',
            address: 'Electronic City, Bangalore',
            employerId: employer.id,
            verificationStatus: 'APPROVED'
        }
    });

    // 4. Create a "Verified" Job
    await prisma.job.create({
        data: {
            title: 'Full Stack React Developer',
            description: 'Join our team to build next-gen fraud detection systems. Must know React, Node, and Prisma.',
            location: 'Bangalore / Remote',
            salary: '₹12L - 18L p.a.',
            type: 'Full-time',
            status: 'APPROVED',
            companyId: company.id,
        }
    });

    console.log('✅ Base seed complete!');
    console.log('Student: student@example.com / student123');
    console.log('Employer: employer@example.com / employer123');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
