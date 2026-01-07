/** @param {NS} ns */
export async function main(ns) {
  let visited = ["home"];
  let found = [];

  while (visited.length) {
    let node = visited.shift();

    if (!found.includes(node)) {
      found.push(node);
    }

    let children = ns.scan(node);

    for (let server of children) {
      if (!found.includes(server)) {
        visited.push(server);
        found.push(server);
      }
    }
  }

  return found;
}
