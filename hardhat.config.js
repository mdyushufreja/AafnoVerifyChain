require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat-config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {}, // Local
    sepolia: {
      url: `https://rpc.sepolia.org`, // Free public RPC, or use Alchemy/Infura
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};

