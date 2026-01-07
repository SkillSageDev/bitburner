/** @param {NS} ns */
export async function main(ns) {
  let server = ns.args[0];
  let state = ns.args[1];
  let pid = ns.args[2];

  if(state === "hack"){
    ns.hack(server);
  } else if (state === "weaken"){
    ns.weaken(server);
  } else if (state === "grow"){
    ns.grow(server);
  }
}
