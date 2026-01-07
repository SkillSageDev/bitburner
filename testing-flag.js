/** @param {NS} ns */
export async function main(ns) {
  const data = ns.flags([
    ['delay', 0], // a default number means this flag is a number
    ['server', 'foodnstuff'], //  a default string means this flag is a string
    ['exclude', []], // a default array means this flag is a default array of string
    ['help', false], // a default boolean means this flag is a boolean
    ['thread', 2], // a default boolean means this flag is a boolean
  ]);

  let helpMessage = `
welcome to help

this is the guide will help you get started with flags
here is the list of each flag value by default

  --delay = ${data["delay"]}
  --server = ${data["server"]}
  --exclude = ${data["exclude"]}
  --help = ${data["help"]}

thank you for using us :3
  `;

  if (data["help"]) {
    ns.tprint(helpMessage);
  }

  ns.tprint(ns.peek(1))
}
