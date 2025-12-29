import BaseCommand from './BaseCommand.js';

export default class DecimalCommand extends BaseCommand {
  execute(engine) {
    engine.inputDecimalPoint();
  }
}
