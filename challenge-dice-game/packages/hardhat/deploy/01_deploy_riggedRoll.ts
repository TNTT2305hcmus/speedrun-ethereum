import { artifacts, deployScript } from "../rocketh/deploy.js";
import { getAddress } from "viem";

/**
 * Deploys RiggedRoll pointing at DiceGame, then hands ownership to RIGGED_ROLL_OWNER
 * (set it in packages/hardhat/.env to the wallet you use in the frontend).
 * Without it, the deployer stays the owner and is the only account able to withdraw.
 */
export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;
    const diceGame = env.get("DiceGame");

    // Validate before deploying, so a typo does not leave a half-finished deployment
    const configuredOwner = process.env.RIGGED_ROLL_OWNER;
    const newOwner = configuredOwner ? getAddress(configuredOwner) : undefined;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGame.address],
    });

    if (!newOwner) {
      console.log("RIGGED_ROLL_OWNER is not set, RiggedRoll owner stays the deployer:", deployer);
      return;
    }

    // On a redeploy of unchanged code the ownership may already have been transferred
    const currentOwner = await env.read(riggedRoll, { functionName: "owner" });
    if (getAddress(currentOwner) !== newOwner) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [newOwner],
        account: deployer,
      });
    }
    console.log("RiggedRoll owner:", newOwner);
  },
  { tags: ["RiggedRoll"] },
);
