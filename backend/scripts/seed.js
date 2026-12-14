const mongoose = require('mongoose');
const env = require('../src/config/env');
const User = require('../src/models/User');
const Task = require('../src/models/Task');

const seedDatabase = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Task.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing users and tasks.');

    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
    });

    const standardUser = await User.create({
      name: 'Alex Morgan',
      email: 'user@example.com',
      password: 'User@123',
      role: 'user',
    });

    const sampleTasks = [
      {
        title: 'Finalize Q3 Architecture Blueprint',
        description: 'Review microservices boundaries and API gateway routing rules.',
        status: 'in-progress',
        priority: 'high',
        assignedTo: admin._id,
      },
      {
        title: 'Audit RBAC Permission Matrix',
        description: 'Verify role-based access controls across all v1 endpoints.',
        status: 'completed',
        priority: 'high',
        assignedTo: admin._id,
      },
      {
        title: 'Implement OAuth2 Token Refresh',
        description: 'Add silent token refresh flow to the frontend Axios interceptor.',
        status: 'pending',
        priority: 'medium',
        assignedTo: standardUser._id,
      },
      {
        title: 'Design Dashboard Analytics Cards',
        description: 'Create responsive summary widgets for pending, active, and completed tasks.',
        status: 'in-progress',
        priority: 'medium',
        assignedTo: standardUser._id,
      },
      {
        title: 'Write Integration Tests for Task CRUD',
        description: 'Ensure Supertest covers create, read, update, and delete edge cases.',
        status: 'completed',
        priority: 'high',
        assignedTo: standardUser._id,
      },
      {
        title: 'Update Deployment Runbook',
        description: 'Document environment variables and MongoDB backup procedures.',
        status: 'pending',
        priority: 'low',
        assignedTo: standardUser._id,
      },
    ];

    await Task.insertMany(sampleTasks);

    console.log('Database seeded successfully:');
    console.log('  Admin: admin@example.com / Admin@123');
    console.log('  User:  user@example.com / User@123');
    console.log(`  Tasks: ${sampleTasks.length} sample tasks inserted`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
