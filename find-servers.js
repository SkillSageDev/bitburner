/** @param {NS} ns */
export async function main(ns) {
  let data = ns.flags([
    ["target", ""]
  ]);
  let visited = ["home"];
  let found = [];
  let pairs = {};
  let isTargetFound = false

  while (visited.length && !isTargetFound) {
    let node = visited.shift();
    if (!found.includes(node)) found.push(node);
    let servers = ns.scan(node);
    for (let server of servers) {
      if (!found.includes(server)) {
        found.push(server);
        visited.push(server);
        pairs[server] = node;
      }
      if (server === data["target"]) {
        isTargetFound = true;
        break;
      }
    }
  }

  let start = "home";
  let target = data["target"];
  let prev = [];

  let keys = Object.keys(pairs);

  for (let i = 0; i < keys.length; i++) {
    if (target === start) break;
    for (let child of keys) {
      if (child === target) {
        prev.unshift(child);
        target = pairs[child];
        break;
      }
    }
  }
  ns.tprint(found, "\n", prev.length == 0 ? "" : prev);
  // ns.upgradePurchasedServer("home", ns.getServerMaxRam()*2);
}
