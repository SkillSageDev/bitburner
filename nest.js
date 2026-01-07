/** @param {NS} ns */
export async function main(ns) {
  ns.disableLog("ALL");
  ns.clearPort(1);
  while (true) {
    await ns.sleep(1000);
    let initialRam = 8
    let serverCost = ns.getPurchasedServerCost(initialRam);
    let player = ns.getPlayer();
    let maxRam = ns.getPurchasedServerMaxRam();
    let maxServers = ns.getPurchasedServerLimit()
    let servers = ns.getPurchasedServers();

    let fullMaxedServers = [];

    if (servers.length !== maxServers && player.money > serverCost) {
      let server = ns.purchaseServer("nest-0", 8);
      ns.print(`bought ${server} with ${initialRam}GB ram`)
    }

    for (let server of servers) {
      let ram = ns.getServerMaxRam(server);
      let canUpgrade = ns.getPurchasedServerUpgradeCost(server, ram * 2);

      if (fullMaxedServers.includes(server)) continue;

      if (!canUpgrade) {
        fullMaxedServers.push(server);
        ns.print(`the ${server} is MAXED with ${ram * 2}GB ram`)
        continue;
      }

      if (maxRam > ram) {
        let newRam;
        if (ns.upgradePurchasedServer(server, ram * 2)) {
          newRam = ns.getServerMaxRam(server);
          let condition = (((ram / newRam) >= 0.5) || newRam === maxRam) ? true : false;
          ns.print(`upgraded ${server} ram to ${ram * 2}GB`)
          ns.clearPort(1);
          ns.writePort(1, {
            "server": server,
            "isWorthRehack": condition,
            "isBoughtAllServers": ns.getPurchasedServers().length === 25 ? true : false,
          })
          ns.tprint(server, " ", maxRam, " ", ram, " ", newRam);
          ns.tprint(ns.peek(1));
          await ns.sleep(1000);
        }
      }
    }

    if (fullMaxedServers.length === maxServers) {
      ns.tprint("maxed out everything nest servers");
      ns.exit()
    }
  }
}
