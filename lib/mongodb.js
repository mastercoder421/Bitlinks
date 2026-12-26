import { MongoClient } from "mongodb";

const options = {
  serverSelectionTimeoutMS: 10000,
};

const globalForMongo = globalThis;

function getClientPromise() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return Promise.reject(
      new Error("MONGODB_URI environment variable is not set.")
    );
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    globalForMongo._mongoClientPromise = client.connect().catch((error) => {
      // Clear failed promise so subsequent requests can retry connecting.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalForMongo._mongoClientPromise;
}

export default getClientPromise;
