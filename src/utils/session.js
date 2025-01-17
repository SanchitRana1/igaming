export class Session {
  constructor() {
    this.favCasinoGamesList = new Map();
    this.favMatchList = new Map();
    this.preSocket = null;
    this.liveSocket = null;
    this.socket = null;
  }

  addCasinoFavGame(gameId, status) {
    this.favCasinoGamesList.set(gameId, status);
  }

  getCasinoFavGame(gameId) {
    return this.favCasinoGamesList.get(gameId);
  }

  clearCasinoFavGames() {
    this.favCasinoGamesList.clear();
  }

  addSportsbookMatch(matchId, status) {
    this.favCasinoGamesList.set(matchId, status);
  }

  getSportsbookMatch(matchId) {
    return this.favCasinoGamesList.get(matchId);
  }

  clearSportsbookMatch() {
    this.favCasinoGamesList.clear();
  }
}

const session = new Session();
export default session;
