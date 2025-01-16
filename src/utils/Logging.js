export class Logging {
  constructor() {
    this.sportsbookLog = false;
  }

  toggleLogging = () => {
    this.sportsbookLog = !this.sportsbookLog;
  };
}

const logging = new Logging();
export default logging;
