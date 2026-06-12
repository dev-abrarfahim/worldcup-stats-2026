const app = require('../app');
const mongoose = require('../database');

// Vercel serverless entry point
// Ensures MongoDB is connected before handling any request
let dbReady = false;
let dbPromise = null;

module.exports = async (req, res) => {
    if (!dbReady) {
        if (!dbPromise) {
            dbPromise = mongoose.connectDB()
                .then(() => { dbReady = true; })
                .catch((err) => {
                    console.error('⚠️ MongoDB connection failed, requests may fail:', err.message);
                    dbReady = true; // don't retry indefinitely, let routes handle errors
                });
        }
        try {
            await dbPromise;
        } catch (_) {
            // proceed — routes that need DB will return appropriate errors
        }
    }
    return app(req, res);
};
