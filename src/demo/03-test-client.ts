// 在你的其他项目中
import { createPublicClient, createWalletClient, http } from "viem";
import { hardhat } from "viem/chains";

// 连接到本地运行的 Hardhat 节点 --- local-dev-chain
const publicClient = createPublicClient({
  chain: hardhat,
  transport: http("http://127.0.0.1:8545"),
});

const walletClient = createWalletClient({
  chain: hardhat,
  transport: http("http://127.0.0.1:8545"),
});

console.log("publicClient====", publicClient);
console.log("walletClient====", walletClient);
