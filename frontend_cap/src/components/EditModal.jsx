import ProductForm from './ProductForm';

// Modal overlay that wraps ProductForm for editing an existing product.
function EditModal({ product, onSubmit, onClose }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Edit product">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <ProductForm
          initialData={product}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export default EditModal;
