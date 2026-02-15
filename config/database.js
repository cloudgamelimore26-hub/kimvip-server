const dbName = process.env.MONGO_DB_NAME || 'server';

module.exports = {
  url: process.env.MONGO_URI || 'mongodb://localhost:27017',
  options: {
    dbName: dbName,
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
};
