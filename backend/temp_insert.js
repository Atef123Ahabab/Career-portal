
        const mongoose = require('mongoose');
        mongoose.connect('mongodb://localhost:27017/career_portal').then(async () => {
            const db = mongoose.connection.db;
            await db.collection('applications').deleteMany({ jobId: new mongoose.Types.ObjectId('6b0f9a60831069f4f12fdf55') }); // clear old
            await db.collection('applications').insertOne({
                jobId: new mongoose.Types.ObjectId('6b0f9a60831069f4f12fdf55'),
                userEmail: 'ahababatef39@gmail.com',
                fullName: 'Atef Ahabab (Test)',
                phone: '01733591548',
                experience: 5,
                degree: 'Bachelors',
                resumeUrl: '/uploads/applications/test-cv.pdf',
                expectedSalary: 50000,
                status: 'Under Review',
                createdAt: new Date()
            });
            console.log('✅ Inserted test application directly into DB.');
            process.exit(0);
        }).catch(err => { console.error(err); process.exit(1); });
        