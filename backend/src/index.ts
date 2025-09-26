import  express, { Request, Response } from "express";
import cors from "cors";
import User from "../mongoDb/schema";

const app = express();
app.use(express.json());
app.use(cors());


const PORT = 3000;

app.post("/signup" , async(req : Request , res : Response)=> {
    const { userName, email, password } = req.body;

    if(!userName || !email || !password){
        return res.status(400).json({
            message: "All Fields Are Required"
        })
    };

    const userExists = await User.findOne({
        email
    });

    if(userExists){
        return res.status(400).json({
            message: "User Already Exists"
        })
    }


    const user = await User.create({
        userName,
        email,
        password
    });


    return res.status(201).json({
        message: "User Created Successfully",
        user
    });

    
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})