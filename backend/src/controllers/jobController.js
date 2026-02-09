const prisma = require('../config/prisma');

const getAllJobs = async (req, res) => {
    try {
        const jobs = await prisma.job.findMany({
            include: { company: true },
            where: { status: 'APPROVED' }
        });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const applyToJob = async (req, res) => {
    try {
        const { jobId } = req.body;
        const studentId = req.user.id;

        // Check if already applied
        const existing = await prisma.application.findFirst({
            where: { jobId, studentId }
        });

        if (existing) {
            return res.status(400).json({ message: "You have already applied for this job." });
        }

        const application = await prisma.application.create({
            data: {
                jobId,
                studentId,
                status: 'APPLIED'
            }
        });

        res.status(201).json({ message: "Application submitted successfully!", application });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const postJob = async (req, res) => {
    try {
        const { title, description, location, salary, type } = req.body;
        const employerId = req.user.id;

        const company = await prisma.company.findUnique({
            where: { employerId }
        });

        if (!company) {
            return res.status(403).json({ message: "Employer company profile not found." });
        }

        const job = await prisma.job.create({
            data: {
                title,
                description,
                location,
                salary,
                type,
                companyId: company.id,
                status: 'PENDING'
            }
        });

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getStudentApplications = async (req, res) => {
    try {
        const studentId = req.user.id;
        const applications = await prisma.application.findMany({
            where: { studentId },
            include: {
                job: {
                    include: { company: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getEmployerJobs = async (req, res) => {
    try {
        const employerId = req.user.id;
        const company = await prisma.company.findUnique({
            where: { employerId }
        });

        if (!company) {
            return res.status(404).json({ message: "Company profile not found." });
        }

        const jobs = await prisma.job.findMany({
            where: { companyId: company.id },
            include: { _count: { select: { applications: true } } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const reportJob = async (req, res) => {
    try {
        const { jobId, reason, description, anonymous } = req.body;
        const reporterId = anonymous ? null : req.user.id;

        const report = await prisma.report.create({
            data: {
                jobId,
                reason,
                description,
                anonymous,
                reporterId
            }
        });

        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllJobs,
    applyToJob,
    postJob,
    getStudentApplications,
    getEmployerJobs,
    reportJob
};
