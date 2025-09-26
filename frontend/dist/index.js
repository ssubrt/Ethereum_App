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
Object.defineProperty(exports, "__esModule", { value: true });
const ethers_1 = require("ethers");
let Current_Block_Number = 21695414;
const provider = new ethers_1.JsonRpcProvider('https://eth-mainnet.g.alchemy.com/v2/EfMXKqPOwTRoj6ueGBdNI');
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const interestedAddress = ["0x0Ec5A4Ec916E241797dA89a66e25C231bb4150F8", "0xcb07049BDCC9f2dd82b4b63daa9ddA7F69Fe63cC", "0xC615ac50401cd2543e8C0f8A8d0375CE3ba00B2b"];
        const block = yield provider.getBlock(Current_Block_Number, true);
        console.log(block === null || block === void 0 ? void 0 : block.transactions);
    });
}
main();
;
