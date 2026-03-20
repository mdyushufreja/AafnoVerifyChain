import { getContractFactory, getNamedAccounts } from "hardhat";

export async function main() {
  const { deployer } = await getNamedAccounts();
  const Verification = await getContractFactory("Verification", { signer: deployer });
  const verification = await Verification.deploy();
  await verification.waitForDeployment();
  console.log("Verification deployed to:", await verification.getAddress());
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

