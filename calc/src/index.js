import './styles/main.css';
import CalculatorState from './core/CalculatorState';
import CalculatorEngine from './core/CalculatorEngine';
import DigitCommand from './core/commands/DigitCommand';
import DecimalCommand from './core/commands/DecimalCommand';
import OperatorCommand from './core/commands/OperatorCommand';
import UnaryCommand from './core/commands/UnaryCommand';
import EqualsCommand from './core/commands/EqualsCommand';
import BackspaceCommand from './core/commands/BackspaceCommand';
import MemoryCommand from './core/commands/MemoryCommand';
import ClearCommand from './core/commands/ClearCommand';

const state = new CalculatorState();
const engine = new CalculatorEngine(state);

const displayEl = document.getElementById('display');
const buttonsContainer = document.getElementById('buttons-wrap');

function updateDisplay() {
  if (displayEl) {
    displayEl.textContent = engine.getDisplay();
  }
}

const commandFactories = {
  digit: (btn) => new DigitCommand(btn.dataset.value),
  decimal: () => new DecimalCommand(),
  'binary-op': (btn) => new OperatorCommand(btn.dataset.op),
  'unary-op': (btn) => new UnaryCommand(btn.dataset.op),
  equals: () => new EqualsCommand(),
  clear: (btn) => new ClearCommand(btn.dataset.mode),
  backspace: () => new BackspaceCommand(),
  memory: (btn) => new MemoryCommand(btn.dataset.op),
};

if (buttonsContainer) {
  buttonsContainer.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const btn = target.closest('button[data-type]');
    if (!(btn instanceof HTMLElement)) return;

    const type = btn.dataset.type;
    const factory = commandFactories[type];
    if (!factory) return;

    const cmd = factory(btn);
    if (!cmd) return;

    cmd.execute(engine);
    updateDisplay();
  });
}

// initial render
updateDisplay();
