export default class BaseCommand {
  execute(engine) {
    throw new Error('execute() must be implemented');
  }
}
