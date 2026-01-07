/** @param {NS} ns */
export async function main(ns) {
  ns.tprint(`waiting for anyone to send a messaage to port 1`);
  ns.tprint(ns.peek(1));
  // await ns.nextPortWrite(1)
  ns.tprint(`found a message`);
  ns.tprint(ns.readPort(1));
}
