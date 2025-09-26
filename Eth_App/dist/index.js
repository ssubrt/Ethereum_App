"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const model_1 = __importDefault(require("./model"));
const ethers6_1 = require("ethers6");
const bip39_1 = require("bip39");
const config_1 = require("./config");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
const PORT = process.env.PORT || 3000;
const seed = (0, bip39_1.mnemonicToSeedSync)(config_1.PNEUMONIC);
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
app.post("/signup", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userName, passwordHash } = req.body;
    if (!userName || !passwordHash) {
        return res.status(400).json({
            msg: " All fields are required"
        });
    }
    ;
    const client = yield model_1.default.connect();
    try {
        const result = yield client.query('INSERT INTO users (username, passwordHash, depositAddress, privateKey,balance) VALUES ($1, $2, $3, $4, $5) RETURNING id', [userName, passwordHash, "", "", 0]);
        const userId = result.rows[0].id;
        const hdNode = ethers6_1.HDNodeWallet.fromSeed(seed);
        const child = hdNode.derivePath(`m/44/60'/${userId}'/0`);
        yield client.query('UPDATE users SET depositAddress = $1, privateKey = $2 WHERE id=$3', [child.address, child.privateKey, userId]);
        return res.json({
            msg: "User created successfully",
            userId
        });
    }
    catch (error) {
        console.error("Error during signup:", error);
    }
}));
app.get("/depositAddress/:userId", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId } = req.params;
    if (!userId) {
        return res.status(400).json({
            message: "UserId is required"
        });
    }
    ;
    const client = yield model_1.default.connect();
    try {
        const userExists = yield client.query('SELECT * FROM users where id=$1', [userId]);
        if (userExists.rowCount === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        const result = yield client.query("SELECT depositAddress FROM users WHERe id=$1", [userId]);
        const depositAddress = result.rows[0].depositaddress;
        return res.json({
            depositAddress
        });
    }
    catch (error) {
        console.error("Error fetching deposit address:", error);
    }
}));
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
