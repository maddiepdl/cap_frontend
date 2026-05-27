import { useState, useEffect, useCallback } from 'react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import EditModal from '../components/EditModal';
import { getProducts, addProduct, updateProduct } from '../services/product';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null); // product being edited

  // Fetch all products from the backend
  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    setFetchError(null);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setFetchError(err.message);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle adding a new product
  async function handleAdd(productData) {
    await addProduct(productData);
    await fetchProducts();
  }

  // Handle updating an existing product
  async function handleUpdate(productData) {
    await updateProduct(editingProduct.id, productData);
    setEditingProduct(null);
    await fetchProducts();
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Surf Product Dashboard</h1>
      </header>

      <main className="dashboard-main">
        {/* Add Product Form */}
        <section className="section-card">
          <ProductForm onSubmit={handleAdd} />
        </section>

        {/* Product Table */}
        <section className="section-card">
          <h2>All Products</h2>
          {loadingProducts && <p className="loading">Loading products...</p>}
          {fetchError && <p className="fetch-error">Error: {fetchError}</p>}
          {!loadingProducts && !fetchError && (
            <ProductTable
              products={products}
              onEdit={(product) => setEditingProduct(product)}
            />
          )}
        </section>
      </main>

      {/* Edit Modal — only renders when a product is selected for editing */}
      {editingProduct && (
        <EditModal
          product={editingProduct}
          onSubmit={handleUpdate}
          onClose={() => setEditingProduct(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
