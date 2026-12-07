// STEP 1: Array of Objects - Sara Data Yahan Hai
const products = [
    { 
        id: 1, name: "Gold Bangles", price: 15, category: "bangles", image: "Images/bg.01.jpeg", desc: "Pure gold plated bangles, set of 4. Perfect for wedding & party.", rating: "⭐ 4.8 | In Stock" },
    { 
        id: 2, name: "Diamond Ring", price: 45, category: "rings", image: "Images/r.04.png", desc: "Beautiful diamond ring with silver band. Premium quality.", rating: "⭐ 5.0 | In Stock" },
    { 
        id: 3, name: "Pearl Earrings", price: 12, category: "earrings", image: "Images/er.03.png", desc: "Elegant white pearl earrings. Light weight & comfortable.", rating: "⭐ 4.7 | In Stock" },
    { 
        id: 4, name: "Pearl Necklace", price: 28, category: "necklace", image: "Images/n.01.png", desc: "Classic pearl necklace for bridal look. High shine pearls.", rating: "⭐ 4.9 | Only 2 Left" },
    { 
        id: 5, name: "Silver Bangles", price: 18, category: "bangles", image: "Images/b.06.png", desc: "Silver shiny bangles, set of 6. Daily wear & party wear.", rating: "⭐ 4.6 | In Stock" },
    { 
        id: 6, name: "Gold Ring", price: 19, category: "rings", image: "Images/r.05.jpeg", desc: "Simple gold ring for daily wear. 18k gold plated.", rating: "⭐ 4.5 | In Stock" },
    {
        id: 7, name: "Jhumka Earrings", price: 9, category: "earrings", image:"Images/er.05.jpeg", desc: "Traditional jhumka style earrings. Very light & stylish.", rating: "⭐ 4.8 | In Stock" },
    {
        id: 8, name: "Gold Necklace", price: 55, category: "necklace", image: "Images/s.02.png", desc: "Heavy gold necklace for wedding. Premium design.", rating: "⭐ 5.0 | In Stock" }
];

// STEP 2: Cards Banane Wala Function
function displayProducts(list) {
  const container = document.getElementById("product-container");
  container.innerHTML = "";
  document.getElementById("count").innerText = `Showing ${list.length} Products`;

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <p class="category">${product.category.toUpperCase()}</p>
      <div class="details" id="details-${product.id}">
        <b>Description:</b> ${product.desc}<br><br>
        <b>Rating:</b> ${product.rating}<br>
        <b>Product ID:</b> ${product.id}
      </div>
      <button class="btn-details" onclick="showDetails(${product.id}, this)">Show Details</button>
      <button class="btn-cart" onclick="alert('Added ${product.name} to Cart!')">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// STEP 3: Show Details Wala Function
function showDetails(id, btn) {
  const box = document.getElementById(`details-${id}`);
  box.classList.toggle("show");
  if (box.classList.contains("show")) {
    btn.innerText = "Hide Details";
  } else {
    btn.innerText = "Show Details";
  }
}

// STEP 4: Filter Wala Function - Under $20
function filterProducts(type, btn) {
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  let filtered;
  if (type === "all") {
    filtered = products;
  } else if (type === "under20") {
    filtered = products.filter(p => p.price < 20);
  } else {
    filtered = products.filter(p => p.category === type);
  }
  displayProducts(filtered);
}

// Page khulte hi sab dikhao
displayProducts(products);