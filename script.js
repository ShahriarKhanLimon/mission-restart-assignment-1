// API Configuration
const API_BASE_URL = 'https://fakestoreapi.com';

// Fetch all products
async function fetchProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
}

// Fetch single product by ID
async function fetchProductById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        return null;
    }
}

// Display products on index.html
async function displayProducts() {
    const products = await fetchProducts();
    const container = document.getElementById('products-container');
    
    if (!container) return;
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <a href="product.html?id=${product.id}">View Details</a>
        </div>
    `).join('');
}

// Display single product on product.html
async function displayProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    
    if (!productId) return;
    
    const product = await fetchProductById(productId);
    const container = document.getElementById('product-details');
    
    if (!container || !product) return;
    
    container.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h1>${product.title}</h1>
        <p class="price">$${product.price}</p>
        <p class="description">${product.description}</p>
        <p class="rating">Rating: ${product.rating?.rate} / 5</p>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('products-container')) {
        displayProducts();
    }
    if (document.getElementById('product-details')) {
        displayProductDetails();
    }
});