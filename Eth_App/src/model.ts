// import mongoose from "mongoose";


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


import pg from "pg";


const { Pool } = pg;



const pool = new Pool({
    connectionString: process.env.DATABASE_URL! || "testing",
    ssl: { rejectUnauthorized: false },
});


pool.connect()
  .then(() => {
    console.log("Connected to PostgreSQL");
  })
  .catch((error) => {
    console.error("Error connecting to PostgreSQL:", error);
  });

export default pool;