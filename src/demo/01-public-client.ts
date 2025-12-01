import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";

// 只读客户端​ - 用于从区块链读取数据
const publicClient = createPublicClient({
  chain: mainnet,
  // 可传入 http, ws, ipc, httpBatch, wsBatch, ipcBatch
  transport: http(),
});

const blockNumber = await publicClient.getBlockNumber();
console.log("blockNumber====", blockNumber);
const vitalik = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
// 读取余额
const balance = await publicClient.getBalance({
  address: vitalik,
  // address: "0x...",
});
console.log("balance====", balance);
// 读取合约数据
const result = await publicClient.readContract({
  // DAI Contract
  address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
  // ABI 格式应该是 JSON ABI 对象数组，而不是字符串数组
  abi: [
    {
      inputs: [],
      name: "name",
      outputs: [{ internalType: "string", name: "", type: "string" }],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [],
      name: "symbol",
      outputs: [{ internalType: "string", name: "", type: "string" }],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [],
      name: "totalSupply",
      outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [{ internalType: "address", name: "account", type: "address" }],
      name: "balanceOf",
      outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
      stateMutability: "view",
      type: "function",
    },
  ],
  functionName: "balanceOf",
  args: [vitalik],
});
console.log("result====", result);
