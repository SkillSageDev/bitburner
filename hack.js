/** @param {NS} ns */
export async function main(ns) {
  let hostname = ns.args[0];
  while (true) {
    let maxMoney = ns.getServerMaxMoney(hostname);
    let actualMoney = ns.getServerMoneyAvailable(hostname);
    let targetSecurity = ns.getServerMinSecurityLevel(hostname);
    let actualSecurity = ns.getServerSecurityLevel(hostname);
    if (actualMoney < maxMoney * 0.75) await ns.grow(hostname);
    else if (actualSecurity > targetSecurity + 5) await ns.weaken(hostname);
    else await ns.hack(hostname);
    // await ns.hack(hostname);
  }
}
