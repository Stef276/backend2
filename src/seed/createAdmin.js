// Small script to create an admin user if needed (run with node)
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

async function run() {
  await mongoose.connect(MONGO);
  const exists = await User.findOne({ email: 'admin@example.com' }).exec();
  if (exists) {
    console.log('Admin exists');
    process.exit(0);
  }
  const admin = new User({
    first_name: 'Admin',
    last_name: 'User',
    email: 'admin@example.com',
    age: 30,
    password: 'admin123', // will be hashed by pre-save hook
    role: 'admin'
  });
  await admin.save();
  console.log('Admin user created: admin@example.com / admin123');
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
