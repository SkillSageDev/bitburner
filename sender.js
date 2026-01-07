/** @param {NS} ns */
export async function main(ns) {
  ns.clearPort(1);
  ns.writePort(1, "hello wrold");
  ns.writePort(1, {
    virus: "Ahmed",
    serverUpdated: true,
  })
}
