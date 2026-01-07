/** @param {NS} ns */
export async function main(ns) {
  let hostname = "foodnstuff";
  let maxMoney = ns.getServerMaxMoney(hostname);
  let actualMoney = ns.getServerMoneyAvailable(hostname);
  let targetSecurity = ns.getServerMinSecurityLevel(hostname);
  let actualSecurity = ns.getServerSecurityLevel(hostname);
  while (true){
      await ns.hack(hostname);
      if (actualMoney < maxMoney)
        await ns.grow(hostname)
      if (actualSecurity > targetSecurity)
        await ns.weaken(hostname)
  }
}
