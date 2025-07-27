import React, { useState } from 'react';
import { FaSearch, FaFilter, FaPlus } from 'react-icons/fa';
import ItemCard from './ItemCard';
import AddItemModal from './AddItemModal';

const Inventory = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sample inventory data
  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: 'Organic Milk',
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      status: 'expiring',
      expiryText: 'Expires in 2 days',
      quantity: 1
    },
    {
      id: 2,
      name: 'Free Range Eggs',
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1515543904379-7f5d7c46f1d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      status: 'fresh',
      expiryText: 'Expires in 12 days',
      quantity: 6
    },
    {
      id: 3,
      name: 'Vitamin C Tablets',
      category: 'Medicine',
      image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      status: 'warning',
      expiryText: 'Expires in 45 days',
      quantity: 5
    },
    {
      id: 4,
      name: 'Greek Yogurt',
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      status: 'expired',
      expiryText: 'Expired 3 days ago',
      quantity: 2
    }
  ]);

  const filteredItems = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="inventory" id="inventory">
      <div className="container">
        <div className="inventory-header">
          <h2>Your Inventory</h2>
          <div className="inventory-actions">
            <div className="search-bar">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search items..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="filter-btn">
              <FaFilter />
              <span>Filter</span>
            </button>
            <button className="add-item-btn" onClick={() => setShowModal(true)}>
              <FaPlus />
              <span>Add Item</span>
            </button>
          </div>
        </div>
        <div className="inventory-grid">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
      <AddItemModal show={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default Inventory;