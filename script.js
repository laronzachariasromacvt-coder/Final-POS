const menuItems = [
  { name: "Balut", price: 25, img: "images/balut.jpg" },
  { name: "Caviar", price: 3000, img: "images/caviar.jpg" },
  { name: "Dried Pusit", price: 10, img: "images/driedpusit.jpg" },
  { name: "Shawarma", price: 100, img: "images/shawarma.jpg" }
];

const menuDiv = document.getElementById("menu");
const orderList = document.getElementById("order-list");
const totalDisplay = document.getElementById("total");
const payBtn = document.getElementById("payBtn");
const resetBtn = document.getElementById("resetBtn");
const paymentInput = document.getElementById("payment");
const changeDisplay = document.getElementById("change");

let order = {};
let total = 0;

// Render menu with quantity input + button
menuItems.forEach(item => {
  const card = document.createElement("div");
  card.className = "col-md-6 mb-3";
  card.innerHTML = `
    <div class="card">
      <img src="${item.img}" class="card-img-top" alt="${item.name}">
      <div class="card-body">
        <h5 class="card-title">${item.name}</h5>
        <p>₱${item.price}</p>
        <div class="input-group">
          <input type="number" min="1" value="1" class="form-control qty-input">
          <button class="btn btn-primary">Add to order</button>
        </div>
      </div>
    </div>
  `;
  const qtyInput = card.querySelector(".qty-input");
  card.querySelector("button").addEventListener("click", () => {
    const qty = parseInt(qtyInput.value) || 1;
    addToOrder(item, qty);
  });
  menuDiv.appendChild(card);
});

// Add to order
function addToOrder(item, qty) {
  if (!order[item.name]) {
    order[item.name] = { qty: 0, price: item.price };
  }
  order[item.name].qty += qty;
  updateOrder();
}

// Update order list with quantity customizer
function updateOrder() {
  orderList.innerHTML = "";
  total = 0;
  for (let item in order) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    
    // Item name + qty
    const itemText = document.createElement("span");
    itemText.textContent = `${item} (Qty: ${order[item].qty})`;
    
    // Quantity controls
    const controls = document.createElement("div");
    controls.className = "btn-group";
    const minusBtn = document.createElement("button");
    minusBtn.className = "btn btn-sm btn-outline-danger";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", () => {
      if (order[item].qty > 1) {
        order[item].qty--;
      } else {
        delete order[item];
      }
      updateOrder();
    });
    
    const plusBtn = document.createElement("button");
    plusBtn.className = "btn btn-sm btn-outline-success";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => {
      order[item].qty++;
      updateOrder();
    });
    
    controls.appendChild(minusBtn);
    controls.appendChild(plusBtn);
    
    li.appendChild(itemText);
    li.appendChild(controls);
    orderList.appendChild(li);
    
    total += order[item].qty * order[item].price;
  }
  totalDisplay.textContent = total;
}

// Handle payment
payBtn.addEventListener("click", () => {
  const payment = parseInt(paymentInput.value);
  if (payment >= total) {
    const change = payment - total;
    changeDisplay.textContent = `Change: ₱${change}`;
    changeDisplay.classList.remove("text-danger");
    changeDisplay.classList.add("text-success");
  } else {
    changeDisplay.textContent = "Insufficient payment!";
    changeDisplay.classList.remove("text-success");
    changeDisplay.classList.add("text-danger");
  }
});

// Reset button
resetBtn.addEventListener("click", () => {
  order = {};
  total = 0;
  orderList.innerHTML = "";
  totalDisplay.textContent = "0";
  paymentInput.value = "";
  changeDisplay.textContent = "";
  changeDisplay.classList.remove("text-success", "text-danger");
});
