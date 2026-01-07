/** @param {NS} ns */
export async function main(ns) {
  ns.tprint("hello");
  ns.writePort(1, "hello port 1");
  await ns.nextPortWrite(1);
  ns.writePort(1, "h port 1");
  ns.tprint(ns.readPort(1));
  ns.tprint(ns.readPort(1));
}
