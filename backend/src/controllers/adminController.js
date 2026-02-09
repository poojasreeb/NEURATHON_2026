const prisma = require('../config/prisma');

const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await prisma.user.count();
        const totalCompanies = await prisma.company.count();
        const pendingVerifications = await prisma.company.count({ where: { verificationStatus: 'PENDING' } });
        const totalJobs = await prisma.job.count();

        res.json({
            totalUsers,
            totalCompanies,
            pendingVerifications,
            totalJobs
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPendingCompanies = async (req, res) => {
    try {
        const companies = await prisma.company.findMany({
            where: { verificationStatus: 'PENDING' },
            include: { employer: { select: { name: true, email: true } } }
        });
        res.json(companies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateCompanyVerification = async (req, res) => {
    try {
        const { companyId } = req.params;
        const { status } = req.body; // APPROVED, REJECTED

        const updated = await prisma.company.update({
            where: { id: companyId },
            data: { verificationStatus: status }
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getReports = async (req, res) => {
    try {
        const reports = await prisma.report.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAdminStats,
    getPendingCompanies,
    updateCompanyVerification,
    getReports
};
