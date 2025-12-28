import BaseCommand from './BaseCommand';

export default class OperatorCommand extends BaseCommand {
  constructor(opType) {
    super();
    this.opType = opType; // 'ADD', 'SUB', 'MUL', 'DIV', 'POW', 'ROOT'
  }

  execute(engine) {
    engine.setBinaryOperator(this.opType);
  }
}
