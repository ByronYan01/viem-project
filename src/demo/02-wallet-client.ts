import { createWalletClient, custom } from "viem";
import { mainnet } from "viem/chains";

console.log("window.ethereum====", window.ethereum);

// MetaMask 注入：当用户安装 MetaMask 扩展后，它会自动向每个网页的 window 对象添加 ethereum 属性
// EIP-1193 标准：这是以太坊官方定义的 Provider 接口标准，所有兼容钱包（如 MetaMask、Coinbase Wallet）都通过此接口暴露功能

// 一、JSON-RPC 账户方式，通过 JSON-RPC 将交易和消息的签名延迟到目标钱包进行
const walletClient = createWalletClient({
  chain: mainnet,
  // custom 传输器设计用于直接集成 EIP-1193 提供者
  transport: custom(window.ethereum),
});

// DApp --- wallet --- 合约

// DApp 通过 walletClient 获取用户账户
// 可以直接在初始化 createWalletClient 时指定 account
const [address] = await walletClient.getAddresses();

console.log("address====", address);

// 发送交易
// const hash = await walletClient.sendTransaction({
//   account: address,
//   to: "0x...",
//   value: 1000000000000000000n, // 1 ETH
// });

// ========================================================================
// 二、本地账户（私钥、助记词等）方式
