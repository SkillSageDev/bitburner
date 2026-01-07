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

  for (let portOpener of Object.keys(portOpeners)) {
    if (ns.fileExists(portOpener, "home")) {
      let openPort = portOpeners[portOpener];
      openPort(server);
      openedPorts++;
    }
  }

  if (requiredPorts > openedPorts) return false;
  else ns.nuke(server);

  if (!ns.nuke(server)) return false;
  return true;
}

/** @param {NS} ns */
export async function getServers(ns) {
  let allServers = await discover(ns);
  let filteredServers = []
  for (let server of allServers) {
    if (server !== "home" && await canHack(ns, server)) {
      filteredServers.push(server)
    }
  }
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

  let highRamServers = allServers.sort(sortAccordingToRam);
  let servers = filteredServers.filter(el => !el.includes("nest-"));
  let highMoneyServers = servers.sort(sortAccordingToMoney);

  return {
    "servers": servers,
    "highMoneyServers": highMoneyServers,
    "highRamServers": highRamServers,
  }
};

let attackedServers = [];
let hostServers = new Set();
let attackedServersObject = {};
/** @param {NS} ns */
export async function hack(ns) {
  let { highMoneyServers, highRamServers } = await getServers(ns);
  let viruse = "hack.js";
  for (let highRamServer of highRamServers) {
    if (highRamServer !== "home")
      ns.killall(highRamServer);
    // ns.scriptKill(viruse, highRamServer);
    // if we attacked all servers then break
    if (attackedServers.length === highMoneyServers.length) break;
    for (let server of highMoneyServers) {
      let maxRam = ns.getServerMaxRam(highRamServer);
      let viruseRam = ns.getScriptRam(viruse);
      let threads = Math.floor(maxRam / viruseRam) || 1;
      // if we already attacked this server continue
      if (attackedServers.includes(server)) continue;
      ns.scp(viruse, highRamServer);
      if (ns.exec(viruse, highRamServer, threads, server)) {
        if (!attackedServersObject[highRamServer]) {
          attackedServersObject[highRamServer] = [];
        }
        attackedServersObject[highRamServer].push(server);
        attackedServers.push(server);
        hostServers.add(server);
      } else {
        break;
      };
    }
  }
}
/** @param {NS} ns */
export async function main(ns) {
  await ns.sleep(5000)
  ns.killall();
  await ns.sleep(5000)
  ns.tprint(ns.exec("hacknet.js", "home"))
  ns.tprint(ns.exec("nest.js", "home"));
  await hack(ns);
  // check if bought new severs and there ram upgraded to high
  // check if upgraded ram too much then rehack it
  while (true) {
    await ns.sleep(100);
    let { highRamServers, highMoneyServers } = await getServers(ns);
    let needToRehack = false;
    // check if high ram servers and attacked servers are sorted in same way
    for (let hostServer of hostServers) {
      if (needToRehack) break;
      for (let highRamServer of highRamServers) {
        if (hostServer !== highRamServer) {
          // this means either a server got upgraded too much
          // or bought a new servers
          needToRehack = true;
          break;
        }
      }
    }

    if (!needToRehack) continue;
    // check if we opened a new port
    ({ highMoneyServers } = await getServers(ns));
    ns.tprint(Object.values(attackedServersObject), " ", Object.values(attackedServersObject).length);
    ns.tprint(highMoneyServers, " ", highMoneyServers.length);
    if (Object.values(attackedServersObject).length < highMoneyServers.length) {
      let hostServers = Object.keys(attackedServersObject);
      hostServers.forEach(host => ns.killall(host));
      attackedServers = [];
      attackedServersObject = {};
      await hack(ns);
    }

    // await ns.nextPortWrite(1);
    if (!ns.peek(1)) continue;
    let { server, isWorthRehack, isBoughtAllServers } = ns.readPort(1);
    ns.tprint(server, " ", isWorthRehack, " ", isBoughtAllServers)
    // if we didn't bought all servers and got a rehack
    // thats mean we bought a new server that got high ram
    if (!isBoughtAllServers) {
      await hack(ns);
    }

    // if we bought all servers already thats mean
    // a server got updated too much
    if (isBoughtAllServers && isWorthRehack) {
      attackedServers = attackedServers.filter(el => el !== server);
      let target = attackedServersObject[server][0];
      let host = Object.keys(attackedServersObject).filter(key => attackedServersObject[key] === attackedServersObject[server])[0];
      ns.killall(host);
      let threads = Math.floor(ns.getServerMaxRam(host) / ns.getScriptRam("hack.js")) || 1;
      ns.exec("hack.js", host, threads, target)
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
