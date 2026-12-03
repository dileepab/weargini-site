const WHATSAPP_NUMBER = '94702010070';

const filterButtons = document.querySelectorAll('[data-filter]');
const dropCards = document.querySelectorAll('[data-category]');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    dropCards.forEach((card) => {
      const match = target === 'all' || card.dataset.category === target;
      card.hidden = !match;
    });
  });
});

// Order Modal with Modern Web Guidance light-dismiss + Safari fallback
const dialog = document.getElementById('orderDialog');
const closeBtn = document.getElementById('closeDialogBtn');
const dialogTitle = document.getElementById('dialogTitle');
const dialogPrice = document.getElementById('dialogPrice');
const dialogWhatsapp = document.getElementById('dialogWhatsapp');
const sizeButtons = document.querySelectorAll('[data-size]');

let activeItem = { name: '', price: '' };
let activeSize = 'L';

function syncWhatsappHref() {
  const msg = `Hi GINI! I want to order: ${activeItem.name} (Size: ${activeSize}, ${activeItem.price} - Free Islandwide Delivery).`;
  dialogWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

document.querySelectorAll('[data-order-item]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeItem = {
      name: btn.dataset.orderItem,
      price: btn.dataset.orderPrice,
    };
    dialogTitle.textContent = activeItem.name;
    dialogPrice.textContent = `${activeItem.price} · Free Islandwide Delivery`;
    syncWhatsappHref();
    dialog.showModal();
  });
});

sizeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeSize = btn.dataset.size;
    sizeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    syncWhatsappHref();
  });
});

closeBtn.addEventListener('click', () => dialog.close());

// Mandatory light-dismiss fallback for browsers without <dialog closedby="any">
if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!isContent) dialog.close();
  });
}
