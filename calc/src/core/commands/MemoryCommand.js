import BaseCommand from './BaseCommand';

export default class MemoryCommand extends BaseCommand {
  constructor(op) {
    super();
    this.op = op;
  }

  execute(engine) {
    switch (this.op) {
      case 'MC':
        engine.memoryClear();
        break;
      case 'M_PLUS':
        engine.memoryAdd();
        break;
      case 'M_MINUS':
        engine.memorySubtract();
        break;
      case 'MR':
        engine.memoryRecall();
        break;
      default:
    }
  }
}
