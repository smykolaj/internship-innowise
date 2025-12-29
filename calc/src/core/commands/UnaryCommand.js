import BaseCommand from './BaseCommand.js';

export default class UnaryCommand extends BaseCommand {
  constructor(opType) {
    super();
    this.opType = opType; // 'SQRT', 'SQUARE', 'SIGN', 'FACTORIAL', ...
  }

  execute(engine) {
    engine.applyUnaryOperator(this.opType);
  }
}
