const BASE_URL = 'https://capstone-maddie.pathway4.click';

// Fetch all products
export async function getProducts() {
  const response = await fetch(`${BASE_URL}/get_products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

// Add a new product
export async function addProduct(product) {
  const response = await fetch(`${BASE_URL}/add_product`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('Failed to add product');
  return response.json();
}

// Update an existing product by ID
export async function updateProduct(id, product) {
  const response = await fetch(`${BASE_URL}/update_product/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('Failed to update product');
  return response.json();
}
