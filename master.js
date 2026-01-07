import { main as discover } from "./discover.js"

/** @param {NS} ns */
export async function canHack(ns, server) {
  let hackingLevel = ns.getHackingLevel();
  let serverHackingLevel = ns.getServerRequiredHackingLevel(server);
  let requiredPorts = ns.getServerNumPortsRequired(server);
  let openedPorts = 0;
  let portOpeners = {
    "BruteSSH.exe": ns.brutessh,
    "FTPCrack.exe": ns.ftpcrack,
    "relaySMTP.exe": ns.relaysmtp,
    "HTTPWorm.exe": ns.httpworm,
    "SQLInject.exe": ns.sqlinject,
  }

  if (serverHackingLevel > hackingLevel) return false;

  for (let fileName of Object.keys(portOpeners)) {
    if (ns.fileExists(fileName, "home")) {
      let openPort = portOpeners[fileName];
      openPort(server);
      openedPorts++;
    }
  }

  if (requiredPorts > openedPorts) return false;
  else ns.nuke(server);

  // if(!ns.nuke(server)) return false;

  return true;
}

/** @param {NS} ns */
export async function getServers(ns) {
  let sortAccordingToRam = (a, b) => {
    let aRam = ns.getServerMaxRam(a);
    let bRam = ns.getServerMaxRam(b);
    if (aRam > bRam) return -1;
    else if (aRam < bRam) return 1;
    else return 0;
  }
  let sortAccordingToMoney = (a, b) => {
    let aRam = ns.getServerMaxMoney(a);
    let bRam = ns.getServerMaxMoney(b);
    if (aRam > bRam) return -1;
    else if (aRam < bRam) return 1;
    else return 0;
  }

  let allServers = await discover(ns);
  let filteredServers = []
  for (let server of allServers) {
    if (server !== "home" && await canHack(ns, server)) {
      filteredServers.push(server)
    }
  }

  let highRamServers = allServers.sort(sortAccordingToRam);

  let nestServers = filteredServers.filter(el => el.includes("nest-"));
  let servers = filteredServers.filter(el => !el.includes("nest-"));
  let highMoneyServers = servers.sort(sortAccordingToMoney);

  return {
    "servers": servers,
    "highMoneyServers": highMoneyServers,
    "highRamServers": highRamServers,
    "nestServers": nestServers,
  }
};

/** @param {NS} ns */
export async function hack(ns, virus, target) {
  let { highRamServers } = await getServers(ns);
  for (let host of highRamServers) {
    if (attackedServers.includes(host)) continue;
    if (!ns.fileExists(virus, host)) ns.scp(virus, host);
    let threads = Math.floor(ns.getServerMaxRam(host) / ns.getScriptRam(virus)) || 1;
    if (ns.exec(virus, host, threads, target)) {
      attackedServers.push(host);
      break;
    }
  }

  // for(let hostServer of highRamServers){
  //   ns.scriptKill(viruse, highRamServer);
  //   if(attackedServers.length === highMoneyServers.length) break;
  //   for(let server of highMoneyServers){
  //     let maxRam = ns.getServerMaxRam(highRamServer);
  //     let viruseRam = ns.getScriptRam(viruse);
  //     let threads = Math.floor(maxRam/viruseRam) || 1;
  //     if(attackedServers.includes(server)) continue;
  //     ns.scp(viruse, highRamServer);
  //     if(ns.exec(viruse ,highRamServer, threads, server)) {
  //       attackedServers.push(server);
  //     } else {
  //       break;
  //     };
  //   }
  // }
}

/** @param {NS} ns */
export async function foundNewServers() {
  let newServers = []
  return false;
}
/** @param {NS} ns */
export async function getServersRam(ns) {
  let { nestServers } = await getServers();
  let serversRam = {};
  for (let server of nestServers) {
    serversRam[server] = ns.getServerMaxRam(server);
  }
  return serversRam;
}

/** @param {NS} ns */
export function isServerUpdated(ns, server) {
  let serversRam = getServersRam(ns);
  return ns.getServerMaxRam(server) < serversRam[server];
}
let currentServers = [];
let attackedServers = [];
/** @param {NS} ns */
export async function main(ns) {
  ns.killall();
  ns.exec("hacknet.js", "home");
  ns.exec("nest.js", "home");

  let virus = "hack.js";
  let { highMoneyServers, highRamServers } = await getServers(ns);
  for (let server of highMoneyServers) {
    await hack(ns, virus, server);
  }

  while (true) {
    await ns.sleep(5000);
    for (let server of highRamServers) {
      if (isServerUpdated(server) || foundNewServers()) {
        await hack(ns, virus, server);
      }
    }
  }
  // await multithreading(ns);
  // let scriptName = "hack.js";
  // ns.scriptKill(scriptName, "home");
  // let data = ns.flags([
  //   ["thread", 0],
  //   ["target", ""],
  // ]);
  // let servers = await discover(ns);
  // let myHackingLevel = ns.getHackingLevel();
  // let hostServer = "home"
  // for (let server of servers) {
  //   ns.scriptKill(scriptName, server);
  //   let serverHackingLevel = ns.getServerRequiredHackingLevel(server);
  //   let requiredPorts = ns.getServerNumPortsRequired(server);
  //   let scriptRam = ns.getScriptRam("hack.js");
  //   let currentScriptRam = ns.getScriptRam(scriptName)
  //   let usedRam = hostServer != "home" ? ns.getServerUsedRam("home") : currentScriptRam + ns.getServerUsedRam("home");
  //   let maxRam = ns.getServerMaxRam("home");
  //   let totalNeededRam = scriptRam + usedRam;

  //   if (myHackingLevel < serverHackingLevel) {
  //     continue;
  //   }
  //   if (requiredPorts > 2) {
  //     continue;
  //   }
  //   if (requiredPorts) {
  //     ns.brutessh(server);
  //     ns.ftpcrack(server);
  //   }
  //   if (!ns.hasRootAccess(server)) {
  //     if (ns.nuke(server)) {
  //     } else {
  //       continue;
  //     };
  //   }
  //   if (ns.exec("hack.js", "home", data["thread"] || Math.floor(maxRam / (scriptRam + currentScriptRam)), data["target"] || server)) {
  //   } else {
  //     for (let hostServer of servers) {
  //       let usedRam = ns.getServerUsedRam(hostServer);
  //       let maxRam = ns.getServerMaxRam(hostServer);
  //       let totalNeededRam = scriptRam + usedRam;
  //       if (totalNeededRam < maxRam) {
  //         if (ns.scp("hack.js", hostServer, "home")) {
  //         } else {
  //           continue
  //         };
  //         if (ns.exec("hack.js", hostServer, data["thread"] || Math.floor(maxRam / scriptRam), data["target"] || server)) {
  //           break;
  //         } else {
  //           continue
  //         };
  //       }
  //     }
  //   }
  // };
}
