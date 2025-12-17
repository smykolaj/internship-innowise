import './styles/main.css';

const display = document.getElementById('display');

if (display) {
  display.textContent = '0';
}
const msg = 'hello double quotes'; // extra double quotes
// unused variable to trigger eslint
console.log(msg);
// later you’ll import your calculator engine + commands here
