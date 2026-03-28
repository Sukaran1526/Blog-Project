import mongoose from "mongoose"

const connection = async (username, pwd) => {
    const dbName = process.env.DB_NAME || 'test';
    const URL = `mongodb+srv://${username}:${pwd}@cluster0.owh32j1.mongodb.net/${dbName}?appName=Cluster0`;
    try {
        const result = await mongoose.connect(URL);
        console.log('database connected successfully');
        return result;
    } catch (error) {
        console.log('Error while connecting with the database', error);
        throw error;
    }
};

export default connection;