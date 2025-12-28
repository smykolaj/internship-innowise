import BaseCommand from './BaseCommand.js';

export default class EqualsCommand extends BaseCommand {
  execute(engine) {
    engine.equals();
  }
}
