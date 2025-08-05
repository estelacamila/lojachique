const produtos = [
  {
    id: 1,
    nome: "Vestido Safira",
    preco: 699.9,
    imagem: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
    descricao: "Elegância absoluta com toque de sofisticação."
  },
  {
    id: 2,
    nome: "Blazer Ônix",
    preco: 899.5,
    imagem: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    descricao: "Corte perfeito e acabamento premium para momentos especiais."
  },
  {
    id: 3,
    nome: "Conjunto Topázio",
    preco: 799.0,
    imagem: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
    descricao: "Estilo moderno com conforto e elegância."
  }
];

const productsGrid = document.getElementById('products-grid');
const modal = document.getElementById('product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDescription = document.getElementById('modal-description');
const modalAddToCart = document.getElementById('modal-add-to-cart');
const modalClose = document.getElementById('modal-close');
const cartIcon = document.getElementById('cart-icon');
const cart = document.getElementById('cart');
const cartCloseBtn = document.getElementById('cart-close');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

let currentProduct = null;
let cartItems = [];

// Formata preço para BRL
function formatPrice(price) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Renderiza produtos na grade com botão "X" para remover da visualização
function renderProducts() {
  productsGrid.innerHTML = '';
  produtos.forEach(produto => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.dataset.id = produto.id;
    card.innerHTML = `
      <button class="remove-product-btn" aria-label="Remover ${produto.nome} da visualização">&times;</button>
      <img class="product-img" src="${produto.imagem}" alt="${produto.nome}" />
      <div class="product-info">
        <h3>${produto.nome}</h3>
        <p>${formatPrice(produto.preco)}</p>
        <button aria-label="Ver detalhes do ${produto.nome}">Detalhes</button>
      </div>
    `;
    productsGrid.appendChild(card);

    // Botão remover produto da grade
    card.querySelector('.remove-product-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      removeProductFromView(produto.id);
    });

    // Abrir modal ao clicar no botão detalhes
    card.querySelector('button:last-of-type').addEventListener('click', () => {
      openModal(produto);
    });
  });
}

function removeProductFromView(id) {
  // Remove produto do array e re-renderiza (só da visualização, não do "produtos" original)
  const index = produtos.findIndex(p => p.id === id);
  if (index > -1) {
    produtos.splice(index, 1);
    renderProducts();
  }
}

// Abre modal com detalhes do produto
function openModal(produto) {
  currentProduct = produto;
  modalImg.src = produto.imagem;
  modalImg.alt = produto.nome;
  modalTitle.textContent = produto.nome;
  modalPrice.textContent = formatPrice(produto.preco);
  modalDescription.textContent = produto.descricao;
  modal.classList.remove('hidden');
}

// Fecha modal
function closeModal() {
  modal.classList.add('hidden');
  currentProduct = null;
}

// Adiciona item ao carrinho
function addToCart() {
  if (!currentProduct) return;
  const existingItem = cartItems.find(item => item.id === currentProduct.id);
  if (existingItem) {
    existingItem.quantidade++;
  } else {
    cartItems.push({ ...currentProduct, quantidade: 1 });
  }
  updateCart();
  closeModal();
}

// Atualiza visual do carrinho
function updateCart() {
  cartItemsList.innerHTML = '';
  let total = 0;
  cartItems.forEach(item => {
    total += item.preco * item.quantidade;

    const li = document.createElement('li');
    li.classList.add('cart-item');

    li.innerHTML = `
      <span class="cart-item-name">${item.nome} (${item.quantidade})</span>
      <span class="cart-item-price">${formatPrice(item.preco * item.quantidade)}</span>
      <button aria-label="Remover ${item.nome} do carrinho" class="remove-btn" data-id="${item.id}">&times;</button>
    `;

    cartItemsList.appendChild(li);
  });

  cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantidade, 0);
  cartTotal.textContent = formatPrice(total);
  checkoutBtn.disabled = cartItems.length === 0;
}

// Remove item do carrinho
cartItemsList.addEventListener('click', e => {
  if (e.target.classList.contains('remove-btn')) {
    const id = parseInt(e.target.getAttribute('data-id'));
    cartItems = cartItems.filter(item => item.id !== id);
    updateCart();
  }
});

// Alternar visibilidade do 
cartIcon.addEventListener('click', () => {
  cart.classList.toggle('show');
});

cartCloseBtn.addEventListener('click', () => {
  cart.classList.remove('show');
});

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

modalAddToCart.addEventListener('click', addToCart);

renderProducts();
updateCart();
