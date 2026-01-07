import { main as discover } from "./discover.js"
/** @param {NS} ns */
export async function main(ns) {
  let scriptName = "hack.js"
  ns.scriptKill(scriptName, "home");
  let data = ns.flags([
    ["thread", 0],
    ["target", ""],
  ]);
  let sortAccordingToRam = (a, b) => {
    let aRam = ns.getServerMaxRam(a);
    let bRam = ns.getServerMaxRam(b);
    if (aRam > bRam) return -1;
    else if (aRam < bRam) return 1;
    else return 0;
  }
  let servers = await discover(ns);
  let highRamServers = servers.sort(sortAccordingToRam);
  servers = servers.filter(el => !el.includes("nest-"));
  ns.tprint(servers, " servers");
  ns.tprint(highRamServers, " high ram servers");
  ns.tprint(highRamServers[0]);
  let myHackingLevel = ns.getHackingLevel();
  let hostServer = highRamServers[0];
  for (let server of servers) {
    ns.scriptKill(scriptName, server);
    let serverHackingLevel = ns.getServerRequiredHackingLevel(server);
    let requiredPorts = ns.getServerNumPortsRequired(server);
    let scriptRam = ns.getScriptRam("hack.js");
    let currentScriptRam = ns.getScriptRam("bonga.js");
    let usedRam = hostServer != "home" ? ns.getServerUsedRam(hostServer) : currentScriptRam + ns.getServerUsedRam(hostServer);
    let maxRam = ns.getServerMaxRam(hostServer);
    let totalNeededRam = scriptRam + usedRam;
    ns.tprint(`
current server to hack: ${server}
required ports: ${requiredPorts}
required ram to run script: ${scriptRam}
used ram on server: ${usedRam}
available ram on server: ${maxRam - usedRam}
max ram on server: ${maxRam}
used ram + script ram: ${totalNeededRam}

proceding...
    `);
    if (myHackingLevel < serverHackingLevel) {
      ns.tprint(`
current hacking level: ${myHackingLevel}
server hacking level: ${serverHackingLevel}

server level too much high! 
the server ${server} is not good :C

looking for another server...
      `);
      continue;
    }

    ns.tprint(`
current hacking level: ${myHackingLevel}
server hacking level: ${serverHackingLevel}

server level is ok, can be hacked!

proceding...
    `);
    if (requiredPorts > 3) {
      ns.tprint(`
required ports to hack: ${requiredPorts}

that it is too much!
the server ${server} is not good :C

looking for another server...
    `);
      continue;
    }
    ns.tprint(`
required ports to hack: ${requiredPorts}

server level is ok, can be hacked!

proceding...
    `);
    if (requiredPorts) {
      ns.brutessh(server);
      ns.ftpcrack(server);
      ns.relaysmtp(server);
    }
    if (!ns.hasRootAccess(server)) {
      ns.tprint(`
the ${server} doesn't have root access

proceding on nuking the server...
      `);
      if (ns.nuke(server)) {
        ns.tprint(`
nuked ${server} successfully!

proceding...
        `);
      } else {
        ns.tprint(`
nuked ${server} faild

the server ${server} is not good :C

looking for another server...
        `);
        continue;
      };
    }
    ns.tprint(`
the ${server} has root access

proceding...
    `);
    if (totalNeededRam < maxRam) {
      ns.tprint(`
total needed ram: ${totalNeededRam}
max ram on server: ${maxRam}

script can run on the server

running hack.js in home, targeting ${server}...
      `);
      if (ns.exec("hack.js", hostServer, data["thread"] || Math.floor(maxRam / scriptRam), data["target"] || server)) {
        await ns.sleep(1000);
        ns.tprint(`
executed hack.js in ${server} successfully
host server is ${hostServer}
threads: ${data["thread"] || Math.floor(maxRam / scriptRam)}

hack.js is now running in ${server}
END

      `);
      }
    } else {
      ns.tprint(`
total needed ram: 
the home server max ram ${maxRam} is not enough for total needed ram ${totalNeededRam}

looking for another server to run the hack script from...
      `);
      for (let hostServer of highRamServers) {
        let usedRam = ns.getServerUsedRam(hostServer);
        let maxRam = ns.getServerMaxRam(hostServer);
        let totalNeededRam = scriptRam + usedRam;
        ns.tprint(`
host server: ${hostServer}
required ports: ${requiredPorts}
required ram to run script: ${scriptRam}
used ram on server: ${usedRam}
available ram on server: ${maxRam - usedRam}
max ram on server: ${maxRam}
used ram + script ram: ${totalNeededRam}
has root access: ${ns.hasRootAccess(hostServer)}

proceding...
        `);
        if (totalNeededRam < maxRam) {
          ns.tprint(`
total needed ram: ${totalNeededRam}
max ram on server: ${maxRam}

script can run on the server

transfering hack.js to ${hostServer}, to target ${server}...
        `);
          if (ns.scp("hack.js", hostServer, "home")) {
            ns.tprint(`
transfered hack.js to ${hostServer} successfully

proceding..
            `);
          } else {
            ns.tprint(`
transfering hack.js to ${hostServer} faild :C

looking for another host server...
            `);
            continue
          };
          if (ns.exec("hack.js", hostServer, data["thread"] || Math.floor(maxRam / scriptRam), data["target"] || server)) {
            await ns.sleep(1000);
            ns.tprint(`
executed hack.js in ${server} successfully
host server is ${hostServer}

threads: ${data["thread"] || Math.floor(maxRam / scriptRam)}

hack.js is now running in ${server}
END
  
            `);
            break;
          } else {
            ns.tprint(`
executing hack.js in ${server} faild
host server is ${hostServer}

looking for another host server...
            `);
            continue
          };
        }
      }
    }
  };
}
