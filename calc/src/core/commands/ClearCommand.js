import BaseCommand from './BaseCommand.js';

export default class ClearCommand extends BaseCommand {
  constructor(mode) {
    super();
    this.mode = mode;
  }

  execute(engine) {
    if (this.mode === 'all') {
      engine.clearAll();
    } else {
      // treat anything else as "clear entry"
      engine.clearEntry();
    }
  }
}
