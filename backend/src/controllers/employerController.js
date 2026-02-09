const prisma = require('../config/prisma');

const getJobApplicants = async (req, res) => {
    try {
        const { jobId } = req.params;
        const employerId = req.user.id;

        // Verify employer owns the job
        const job = await prisma.job.findUnique({
            where: { id: jobId },
            include: { company: true }
        });

        if (!job || job.company.employerId !== employerId) {
            return res.status(403).json({ message: "Unauthorized access to applicants." });
        }

        const applicants = await prisma.application.findMany({
            where: { jobId },
            include: {
                student: {
                    select: { id: true, name: true, email: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(applicants);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body; // SHORTLISTED, REJECTED, etc.
        const employerId = req.user.id;

        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: { job: { include: { company: true } } }
        });

        if (!application || application.job.company.employerId !== employerId) {
            return res.status(403).json({ message: "Unauthorized to update application status." });
        }

        const updated = await prisma.application.update({
            where: { id: applicationId },
            data: { status }
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getEmployerStats = async (req, res) => {
    try {
        const employerId = req.user.id;
        const company = await prisma.company.findUnique({
            where: { employerId },
            include: { jobs: { include: { _count: { select: { applications: true } } } } }
        });

        if (!company) return res.status(404).json({ message: "Company not found" });

        const totalJobs = company.jobs.length;
        const totalApplicants = company.jobs.reduce((acc, job) => acc + job._count.applications, 0);

        res.json({
            totalJobs,
            totalApplicants,
            verificationStatus: company.verificationStatus
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    getJobApplicants,
    updateApplicationStatus,
    getEmployerStats
};
