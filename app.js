const products = [
  { name: 'Баурсаки', price: 100 },
  { name: 'Самса', price: 450 },
  { name: 'Хлеб домашний', price: 350 },
  { name: 'Торт «Медовик»', price: 6500 },
];
const qty = products.map(() => 0);
const tenge = (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸';

function render() {
  const list = document.getElementById('products');
  list.innerHTML = '';
  products.forEach((p, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${p.name} — ${tenge(p.price)}</span>
      <span><button data-i="${i}" data-d="-1">−</button> ${qty[i]} <button data-i="${i}" data-d="1">+</button></span>`;
    list.appendChild(li);
  });
  const sum = products.reduce((s, p, i) => s + p.price * qty[i], 0);
  const discount = sum >= 10000 ? Math.round(sum * 0.1) : 0;
  document.getElementById('sum').textContent = tenge(sum);
  document.getElementById('discount').textContent = tenge(discount);
  document.getElementById('total').textContent = tenge(sum - discount);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = Number(b.dataset.i);
  qty[i] = Math.max(0, qty[i] + Number(b.dataset.d));
  render();
});

render();
