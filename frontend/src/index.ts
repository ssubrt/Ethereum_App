import { JsonRpcProvider } from "ethers";
let Current_Block_Number = 21695414;


const provider = new JsonRpcProvider(process.env.RPC_URL!);


async function main(){
	const interestedAddress = ["0x0Ec5A4Ec916E241797dA89a66e25C231bb4150F8", "0xcb07049BDCC9f2dd82b4b63daa9ddA7F69Fe63cC", "0xC615ac50401cd2543e8C0f8A8d0375CE3ba00B2b"];

	const block = await provider.getBlock(Current_Block_Number,true);
	console.log(block?.transactions);

}

main();
