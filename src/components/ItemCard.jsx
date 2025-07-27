import React, { useState } from 'react';
import { FaCalendarAlt, FaMinus, FaPlus, FaTrash } from 'react-icons/fa';

const ItemCard = ({ item }) => {
  const [quantity, setQuantity] = useState(item.quantity);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to remove this item from your inventory?')) {
      // Handle delete logic here (would be passed as prop from parent)
    }
  };

  return (
    <div className="item-card">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
        <div className={`item-badge ${item.status}`}>
          {item.status === 'fresh' && 'Fresh'}
          {item.status === 'expiring' && 'Expiring Soon'}
          {item.status === 'expired' && 'Expired'}
          {item.status === 'warning' && 'Low Quantity'}
        </div>
      </div>
      <div className="item-details">
        <div className="item-category">{item.category}</div>
        <h3 className="item-name">{item.name}</h3>
        <div className="item-expiry">
          <FaCalendarAlt />
          <span>{item.expiryText}</span>
        </div>
        <div className="item-actions">
          <div className="item-quantity">
            <button className="quantity-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <FaMinus />
            </button>
            <span>{quantity}</span>
            <button className="quantity-btn" onClick={() => setQuantity(quantity + 1)}>
              <FaPlus />
            </button>
          </div>
          <button className="delete-btn" onClick={handleDelete}>
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;