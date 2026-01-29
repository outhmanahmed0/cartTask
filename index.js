const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");
const shippingPriceElement = document.getElementById("shipping-price");
const popupElement = document.getElementById("popup");
const parentElement = document.querySelector("ul");

let shippingPrice = 8; 

let productList = [
  {
    id: 1,
    name: "Nike Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200",
    price: 259,
    quantity: 1,
    orderLimit: 12,
    size: "36EU - 4US"
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=200",
    price: 180,
    quantity: 1,
    orderLimit: 5,
    size: "42EU - 9US"
  },
  {
    id: 3,
    name: "Classic Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200",
    price: 120,
    quantity: 1,
    orderLimit: 3,
    size: "One Size"
  }
];

function renderCart() {
  parentElement.innerHTML = "";

  productList.forEach(item => {
    const li = document.createElement("li");
    li.className = "flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0";
    li.innerHTML = `
      <div class="shrink-0">
        <img class="h-24 w-24 max-w-full rounded-lg object-cover" src="${item.image}" alt="${item.name}" />
      </div>

      <div class="relative flex flex-1 flex-col justify-between">
        <div class="sm:col-gap-5 sm:grid sm:grid-cols-2">
          <div class="pr-8 sm:pr-5">
            <p class="text-base font-semibold text-gray-900">${item.name}</p>
            <p class="mx-0 mt-1 mb-0 text-sm text-gray-400">${item.size}</p>
          </div>

          <div class="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
            <p class="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">
              $${item.price.toFixed(2)}
            </p>

            <div class="sm:order-1">
              <div class="mx-auto flex h-8 items-stretch text-gray-600">
                <button
                  type="button"
                  data-action="decrement"
                  data-id="${item.id}"
                  class="flex items-center justify-center rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                >
                  -
                </button>
                <div class="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase transition">
                  ${item.quantity}
                </div>
                <button
                  type="button"
                  data-action="increment"
                  data-id="${item.id}"
                  class="flex items-center justify-center rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="absolute top-0 right-0 flex sm:bottom-0 sm:top-auto">
          <button
            type="button"
            data-action="delete"
            data-id="${item.id}"
            class="flex rounded p-2 text-center text-gray-500 transition-all duration-200 ease-in-out focus:shadow hover:text-gray-900"
          >
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    `;
    parentElement.appendChild(li);
  });

  updateTotals();
}

function updateTotals() {
  const subtotal = productList.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (productList.length > 0 ? shippingPrice : 0);

  subtotalElement.innerText = `$${subtotal.toFixed(2)}`;
  shippingPriceElement.innerText = `$${(productList.length > 0 ? shippingPrice : 0).toFixed(2)}`;
  totalElement.innerText = `$${total.toFixed(2)}`;
}

parentElement.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const id = parseInt(button.dataset.id);
  const product = productList.find(p => p.id === id);

  if (action === "increment") {
    if (product.quantity >= product.orderLimit) {
      if (typeof popupElement.showPopover === "function") {
        popupElement.showPopover();
      } else {
        popupElement.style.display = "block";
      }
      return;
    }
    product.quantity++;
  } else if (action === "decrement") {
    if (product.quantity > 1) {
      product.quantity--;
    }
  } else if (action === "delete") {
    productList = productList.filter(p => p.id !== id);
  }

  renderCart();
});

function hidePopover() {
  if (typeof popupElement.hidePopover === "function") {
    popupElement.hidePopover();
  } else {
    popupElement.style.display = "none";
  }
  
  window.location.href = "index.html";
}

const checkoutBtn = document.getElementById("checkout-btn");
checkoutBtn.addEventListener("click", () => {
  alert("Purchase completed successfully!");
});


window.hidePopover = hidePopover;


renderCart();