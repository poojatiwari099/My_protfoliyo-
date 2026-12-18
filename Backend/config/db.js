import dns from "node:dns/promises";
import mongoose from "mongoose";

const ensureMongoSrvResolution = async (uri) => {
  if (!uri.startsWith("mongodb+srv://")) {
    return;
  }

  const authority = uri
    .slice("mongodb+srv://".length)
    .split(/[/?]/)[0];
  const srvHost = authority.includes("@")
    ? authority.slice(authority.lastIndexOf("@") + 1)
    : authority;

  if (!srvHost) {
    return;
  }

  try {
    await dns.resolveSrv(`_mongodb._tcp.${srvHost}`);
  } catch {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
  }
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is missing. Set it in your .env file.");
  }

  await ensureMongoSrvResolution(uri);

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
};

export default connectDB;
