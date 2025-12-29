import BaseCommand from './BaseCommand';

export default class BackspaceCommand extends BaseCommand {
  execute(engine) {
    engine.backspace();
  }
}
