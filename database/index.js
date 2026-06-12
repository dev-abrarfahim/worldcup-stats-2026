const mongoose = require('mongoose');

// Set strictQuery before connection
mongoose.set('strictQuery', false);

// Connection state tracking
let isConnected = false;
let connectionPromise = null;

const MONGODB_OPTIONS = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    // Vercel serverless: keep connection alive across warm invocations
    maxPoolSize: 10,
    minPoolSize: 1,
    maxIdleTimeMS: 60000,
};

function getConnectionUrl() {
    if (process.env.MONGODB_URL) return process.env.MONGODB_URL;
    // Only fall back to localhost in non-serverless environments
    if (!process.env.VERCEL && !process.env.NOW) {
        return 'mongodb://localhost:27017/worldcup2026';
    }
    return null;
}

async function connectDB() {
    // Reuse existing connection if still valid
    if (mongoose.connection.readyState === 1) {
        isConnected = true;
        return mongoose;
    }

    // If a connection attempt is already in progress, wait for it
    if (connectionPromise) {
        return connectionPromise;
    }

    const mongoUrl = getConnectionUrl();
    if (!mongoUrl) {
        console.error('❌ MONGODB_URL is not set. Database operations will fail.');
        throw new Error('MONGODB_URL environment variable is required');
    }

    const isProd = process.env.NODE_ENV === 'production';
    console.log(`🔌 Connecting to MongoDB (${isProd ? 'Production' : 'Development'})...`);

    connectionPromise = mongoose.connect(mongoUrl, MONGODB_OPTIONS)
        .then(() => {
            isConnected = true;
            connectionPromise = null;
            console.log('✅ Successful connection with MongoDB');
            return mongoose;
        })
        .catch((err) => {
            isConnected = false;
            connectionPromise = null;
            console.error('❌ Error: Connection to MongoDB not successful', err.message);
            throw err;
        });

    return connectionPromise;
}

// Export connectDB so controllers can await it before queries
mongoose.connectDB = connectDB;
mongoose.Promise = global.Promise;

module.exports = mongoose;
