/** @param {NS} ns */
export async function main(ns) {
  // ns.tprint("game is over");
  // let opponent = ns.go.getOpponent();
  // ns.go.resetBoardState(opponent, 13)
  // await ns.sleep(5000);
  ns.tprint(ns.go.analysis.getStats())
  let move = [0, 1];
  let board = ns.go.getBoardState();
  ns.tprint(board)
  let validMoves = ns.go.analysis.getValidMoves(board)
  ns.tprint(validMoves);
  ns.tprint(validMoves[0][0]);
  let { type, x, y } = await ns.go.makeMove(...move);

  if (type !== "gameOver") {
    ns.tprint("game is not over");
  } else {
    ns.tprint(`this is current ${type}`);
  }
  let { blackScore, bonusCycles, currentPlayer, komi, previousMove, whiteScore } = ns.go.getGameState();
  ns.tprint(currentPlayer);
  ns.tprint(blackScore);
  ns.tprint(bonusCycles);
  ns.tprint(komi);
  ns.tprint(previousMove);
  ns.tprint(whiteScore);
}
