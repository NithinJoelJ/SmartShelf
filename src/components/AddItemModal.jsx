import React, { useState } from 'react';
import { FaCamera, FaCheck, FaCheckCircle, FaTimes } from 'react-icons/fa';

const AddItemModal = ({ show, onClose }) => {
  const [productName, setProductName] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [uploadStatus, setUploadStatus] = useState('initial');

  const handleFileUpload = (e) => {
    if (e.target.files.length > 0) {
      setUploadStatus('uploading');
      
      // Simulate AI processing
      setTimeout(() => {
        setProductName('Organic Almond Milk');
        setProductCategory('Beverages');
        setExpiryDate('2023-12-15');
        setUploadStatus('complete');
      }, 2000);
    }
  };

  if (!show) return null;

  return (
    <div className="modal active">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Item</h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className="modal-body">
          <div className="upload-area" onClick={() => document.getElementById('fileInput').click()}>
            {uploadStatus === 'initial' && (
              <>
                <FaCamera />
                <h4>Upload Product Images</h4>
                <p>Take pictures from all sides to help our AI detect product details</p>
              </>
            )}
            {uploadStatus === 'uploading' && (
              <>
                <div className="spinner"></div>
                <h4>Analyzing Images...</h4>
              </>
            )}
            {uploadStatus === 'complete' && (
              <>
                <FaCheckCircle style={{ color: 'var(--success)', fontSize: '2.5rem' }} />
                <h4>Product Detected</h4>
                <p style={{ color: 'var(--success)' }}>
                  <FaCheck /> Product details detected successfully
                </p>
              </>
            )}
            <input 
              type="file" 
              id="fileInput" 
              accept="image/*" 
              multiple 
              style={{ display: 'none' }} 
              onChange={handleFileUpload}
            />
          </div>
          <div className="form-group">
            <label htmlFor="productName">Product Name</label>
            <input 
              type="text" 
              id="productName" 
              className="form-control" 
              placeholder="Detected automatically"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="productCategory">Category</label>
            <input 
              type="text" 
              id="productCategory" 
              className="form-control" 
              placeholder="Detected automatically"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input 
              type="text" 
              id="expiryDate" 
              className="form-control" 
              placeholder="Detected automatically"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input 
              type="number" 
              id="quantity" 
              className="form-control" 
              placeholder="1" 
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">Add Item</button>
        </div>
      </div>
    </div>
  );
};

export default AddItemModal;