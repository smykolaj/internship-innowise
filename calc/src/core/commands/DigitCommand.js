import BaseCommand from './BaseCommand.js';

export default class DigitCommand extends BaseCommand {
  constructor(digit) {
    super();
    this.digit = digit;
  }

  execute(engine) {
    engine.inputDigit(this.digit);
  }
}
