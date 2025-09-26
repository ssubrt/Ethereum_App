"use strict";
// import mongoose from "mongoose";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const URI = process.env.MONGODB_URI! || "mongodb://localhost:27017/mydatabase";
// const connect = mongoose.connect(URI!);
// connect.then(() => {
//     console.log("Connected to MongoDB");
// }).catch((error) => {
//     console.error("Error connecting to MongoDB:", error);
// });
// const userSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     ,
//     password: {
//         type: String,
//         required: true,
//     }}
// });
// const User = mongoose.model('User', userSchema);
// export default User;
const pg_1 = __importDefault(require("pg"));
const { Pool } = pg_1.default;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_fj6icpdF2NmT@ep-muddy-cell-advyblzl-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    ssl: { rejectUnauthorized: false },
});
pool.connect()
    .then(() => {
    console.log("Connected to PostgreSQL");
})
    .catch((error) => {
    console.error("Error connecting to PostgreSQL:", error);
});
exports.default = pool;
