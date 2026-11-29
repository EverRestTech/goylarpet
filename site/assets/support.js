import { pairs } from './pairs.js';

const donations = document.querySelector('#donations');
const groupTemplate = document.querySelector('#wallet-group');
const rowTemplate = document.querySelector('#wallet-row');
const available = pairs.filter(pair => pair.confirmed === true && typeof pair.address === 'string' && pair.address.trim());

let activeRow = null;

async function copyAddress(row, pair) {
  if (activeRow) {
    activeRow.querySelector('button').textContent = 'Copy address';
    activeRow.querySelector('[role=status]').textContent = '';
    activeRow.classList.remove('copy-error');
  }
  activeRow = row;
  const status = row.querySelector('[role=status]');
  try {
    await navigator.clipboard.writeText(pair.address);
    if (row === activeRow) {
      row.querySelector('button').textContent = 'Copied';
      status.textContent = pair.token + ' address on ' + pair.network + ' copied';
    }
  } catch {
    if (row === activeRow) {
      row.classList.add('copy-error');
      status.textContent = 'Select the address in this row and copy it manually';
    }
  }
}

for (const token of new Set(available.map(pair => pair.token))) {
  const group = groupTemplate.content.firstElementChild.cloneNode(true);
  group.querySelector('h3 span').textContent = token;
  group.querySelector('h3 img').src = '/assets/tokens/' + token.toLowerCase() + '.png';
  const list = group.querySelector('ul');

  for (const pair of available.filter(pair => pair.token === token)) {
    const row = rowTemplate.content.firstElementChild.cloneNode(true);
    row.querySelector('b').textContent = pair.network;
    if (pair.asset !== token) row.querySelector('small').textContent = pair.asset;
    row.querySelector('code').textContent = pair.address;
    const button = row.querySelector('button');
    button.setAttribute('aria-label', 'Copy address for ' + token + ' on ' + pair.network);
    button.title = 'Send only ' + token + ' on ' + pair.network + ' to this address';
    button.addEventListener('click', () => copyAddress(row, pair));
    list.append(row);
  }
  donations.append(group);
}
document.querySelector('#no-address').hidden = available.length > 0;
