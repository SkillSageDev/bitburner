/** @param {NS} ns */
export async function main(ns) {
  ns.disableLog("ALL");
  while (true) {
    await ns.sleep(100);
    let player = ns.getPlayer();

    let playerMoney = player.money;
    let hacknetPrice = ns.hacknet.getPurchaseNodeCost();
    let maxHacknetNum = ns.hacknet.maxNumNodes();

    let hacknetNum = ns.hacknet.numNodes();

    if (playerMoney > hacknetPrice && hacknetNum != maxHacknetNum) {
      let index = ns.hacknet.purchaseNode();
      ns.print(`purchased hacknet-node-${index}`);
    }

    let fullMaxedHacknets = []
    for (let i = 0; i < hacknetNum; i++) {
      let canUpgradeLevel = ns.hacknet.getLevelUpgradeCost(i);
      let canUpgradeRam = ns.hacknet.getRamUpgradeCost(i);
      let canUpgradeCore = ns.hacknet.getCoreUpgradeCost(i);

      let hacknetName = ns.hacknet.getNodeStats(i).name;
      let hacknetLevel = ns.hacknet.getNodeStats(i).level;
      let hacknetRam = ns.hacknet.getNodeStats(i).ram;
      let hacknetCores = ns.hacknet.getNodeStats(i).cores;


      if (fullMaxedHacknets.includes(i)) continue;

      if (canUpgradeLevel === "Infinity" ||
        canUpgradeRam === "Infinity" ||
        canUpgradeCore === "Infinity") {

        fullMaxedHacknets.push(i);
        ns.print(`${hacknetName} MAXED successfully!`)
        continue;
      }

      if (canUpgradeLevel && playerMoney > canUpgradeLevel) {
        ns.hacknet.upgradeLevel(i);
        ns.print(`upgraded ${hacknetName} [level] to ${hacknetLevel}`);
      }
      if (canUpgradeRam && playerMoney > canUpgradeRam) {
        ns.hacknet.upgradeRam(i);
        ns.print(`upgraded ${hacknetName} [ram] to ${hacknetRam}`);
      }
      if (canUpgradeCore && playerMoney > canUpgradeCore) {
        ns.hacknet.upgradeCore(i);
        ns.print(`upgraded ${hacknetName} [core] to ${hacknetCores}`);
      }
    }

    if (fullMaxedHacknets.length === maxHacknetNum) {
      ns.tprint(`all hacknets purchased and maxed out\n`);
      ns.tprint(`EXISITNG...`);
      ns.exit();
    }
  }
}
