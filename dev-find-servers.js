/** @param {NS} ns */
export async function main(ns) {
  let visited = ["home"];
  let found = [];

  while (visited.length) {
    ns.tprint(`---current visited---`);
    ns.tprint(visited);
    await ns.sleep(100);
    ns.tprint(`---current found---`);
    ns.tprint(found);
    await ns.sleep(100);
    let node = visited.shift();
    ns.tprint(`taking first node [${node}] from visited: ${visited}`);
    await ns.sleep(100);
    ns.tprint(`checking if node [${node}] is found before`);
    await ns.sleep(100);
    if (!found.includes(node)) {
      found.push(node);
      ns.tprint(`node not found!`);
      await ns.sleep(100);
      ns.tprint(`adding "${node}" to found`);
      await ns.sleep(100);
      ns.tprint(`new node "${node}" added to found: `);
      ns.tprint(found);
    } else {
      ns.tprint(`node "${node}" already exist!`);
      await ns.sleep(100);
      ns.tprint(found);
      await ns.sleep(100);
    }
    ns.tprint(`____________________next step____________________`)
    await ns.sleep(100);
    let children = ns.scan(node);
    ns.tprint(`getting children of "${node}"`);
    await ns.sleep(100);
    ns.tprint(children);
    await ns.sleep(100);
    ns.tprint(`procecing children of "${node}"`);
    await ns.sleep(100);
    ns.tprint(`____________________loading children____________________`)
    await ns.sleep(100);
    for (let server of children) {
      ns.tprint(`_____the children of "${node}"_____`)
      ns.tprint(children);
      ns.tprint(`######################`)
      ns.tprint(`check if [${server}] child of "${node}", has been found before?`);
      await ns.sleep(100);
      if (!found.includes(server)) {
        ns.tprint(`[${server}] is not found, adding it to found`);
        await ns.sleep(100);
        visited.push(server);
        found.push(server);
        ns.tprint(`[${server}] child of ${node} added to found:`);
        await ns.sleep(100);
        ns.tprint(found);
        await ns.sleep(100);
      } else {
        ns.tprint(`[${server}] already found!`);
        ns.tprint(`take a look at found`);
        ns.tprint(found);
        await ns.sleep(100);
      }
    }
    ns.tprint(`done adding all children of "${node}": ${children}`);
    await ns.sleep(100);
    ns.tprint(`here is updated found`);
    ns.tprint(found);
    await ns.sleep(100);
    ns.tprint(`____________________done adding children____________________`)
    await ns.sleep(100);
  }
  ns.tprint(found);
}
