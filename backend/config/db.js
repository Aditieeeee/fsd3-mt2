const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error(
      'MONGO_URI environment variable is missing. Set it in backend/.env or Render Environment Variables.'
    );
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusLostFoundDB',
  });

  console.log(
    `MongoDB connected: ${conn.connection.host} (DB: ${conn.connection.name})`
  );
};

module.exports = connectDB;