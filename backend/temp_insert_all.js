
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/career_portal').then(async () => {
    const db = mongoose.connection.db;
    const jobs = await db.collection('jobpostings').find({}).toArray();
    
    for (let job of jobs) {
        await db.collection('applications').deleteMany({ jobId: job._id });
        await db.collection('applications').insertOne({
            jobId: job._id,
            userEmail: 'applicant@test.com',
            fullName: 'Test Applicant',
            phone: '01700000000',
            experience: 3,
            degree: 'Bachelors',
            resumeUrl: '/uploads/applications/1796744846168-37344522-Atef_Ahabab_CV with picture.pdf',
            expectedSalary: 40000,
            status: 'Under Review',
            createdAt: new Date()
        });
    }
    console.log('✅ Injected into ' + jobs.length + ' jobs.');
    process.exit(0);
});
