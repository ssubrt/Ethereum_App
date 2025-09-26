import express , {Request , Response} from "express";
import cors from "cors";
// import User from "./model";
import bcryptjs from "bcryptjs";
import pool from "./model";
import { HDNodeWallet, Wallet } from "ethers6";
import {  mnemonicToSeedSync } from "bip39";






const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
const seed = mnemonicToSeedSync(process.env.PNEUMONIC!);


// app.post("/signup" , async (req: Request ,res: Response) => {
//     const {userName , email, password } = req.body();

//     if(!userName  || !email || !password) {
//         return res.status(400).json({
//             msg: "All fields are required"
//         })
//     };

//     const user  = await User.findOne({
//         email : email,
//         userName 
//     });

//     if(!user) {
//         return res.status(400).json({
//             message: "User Already Exists, Try Logging in"
//         });
//     };

//     const salt = await bcryptjs.genSalt(10);
//     const hashedPassword = await bcryptjs.hash(password, salt);

//     const newUser =  new User({
//         userName,
//         email,
//         password : hashedPassword
//     });

//     await newUser.save();

//     return res.status(201).json({
//         message: "User Created Successfully",
//         user: newUser
//     });
// });

app.post("/signup", async (req: Request,res: Response) => {
    

    const {userName , passwordHash} = req.body;

    if(!userName || !passwordHash) {
        return res.status(400).json({
            msg:" All fields are required"
        })
    };

    const client = await pool.connect();

    try{
        const result = await client.query('INSERT INTO users (username, passwordHash, depositAddress, privateKey,balance) VALUES ($1, $2, $3, $4, $5) RETURNING id',[userName, passwordHash, "", "",0]);        
         
        const userId = result.rows[0].id;
        const hdNode = HDNodeWallet.fromSeed(seed);
        const child = hdNode.derivePath(`m/44/60'/${userId}'/0`);

        await client.query('UPDATE users SET depositAddress = $1, privateKey = $2 WHERE id=$3', [child.address, child.privateKey, userId]);

        return res.json({
            msg: "User created successfully",
            userId
        })
    }
    catch (error: any){
        console.error("Error during signup:", error);
    }
});


app.get("/depositAddress/:userId", async (req:Request, res:Response) => {

    const { userId }  = req.params;

    if(!userId) {
        return res.status(400).json({
            message: "UserId is required"
        })
    };

    const client  = await pool.connect();

    try{

        const userExists = await client.query('SELECT * FROM users where id=$1',[userId]);
        if(userExists.rowCount === 0){
            return res.status(404).json({
                message: "User not found"
            })
        }

        const result = await client.query("SELECT depositAddress FROM users WHERe id=$1",[userId]);

        const depositAddress = result.rows[0].depositaddress;

        return res.json({
            depositAddress
        });

    }
    catch(error : any){
        console.error("Error fetching deposit address:", error);
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})