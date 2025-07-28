import React, { useState, useEffect } from 'react';
import { FiTrash2, FiCalendar, FiPlus, FiMinus, FiUpload, FiPlusCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { createGlobalStyle } from 'styled-components';

// Import default images (you'll need to add these files to your project)
import milkImage from './milk.png';
import eggsImage from './eggs.png';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background-color: #f8fafc;
    color: #1e293b;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.header`
  margin-bottom: 2.5rem;
  text-align: center;

  h1 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 0.5rem;
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    color: #64748b;
    font-size: 1.1rem;
  }
`;

const InputSection = styled(motion.div)`
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  margin-bottom: 2.5rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  align-items: end;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-size: 0.875rem;
    color: #64748b;
    font-weight: 500;
  }
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s;
  background-color: #f8fafc;

  &:focus {
    outline: none;
    border-color: #818cf8;
    box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.2);
  }
`;

const FileInputWrapper = styled.div`
  position: relative;
  overflow: hidden;
  display: inline-block;

  input[type="file"] {
    position: absolute;
    left: 0;
    top: 0;
    opacity: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;
  }
`;

const FileInputLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background-color: #f1f5f9;
  border: 1px dashed #cbd5e1;
  border-radius: 0.5rem;
  color: #64748b;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #e2e8f0;
    border-color: #94a3b8;
  }
`;

const AddButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 44px;

  &:hover {
    background-color: #4f46e5;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: #cbd5e1;
    cursor: not-allowed;
    transform: none;
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
`;

const Card = styled(motion.div)`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
`;

const CardImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 0.75rem;
  margin-bottom: 1.25rem;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f1f5f9;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: ${props => props.hasImage ? 'none' : '"No Image"'};
    position: absolute;
    color: #94a3b8;
    font-size: 0.875rem;
  }
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const ExpiryText = styled.p`
  color: ${props => {
    if (props.expired) return '#ef4444';
    if (props.warning) return '#f59e0b';
    return '#64748b';
  }};
  font-size: 0.875rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: ${props => (props.expired || props.warning) ? '500' : 'normal'};
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`;

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: #6366f1;

  &:hover {
    background-color: #f1f5f9;
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const QuantityValue = styled.span`
  font-size: 1.125rem;
  font-weight: 600;
  min-width: 24px;
  text-align: center;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.2s;
  padding: 0.25rem;
  border-radius: 0.25rem;

  &:hover {
    color: #ef4444;
    background-color: #fee2e2;
  }
`;

const EmptyState = styled(motion.div)`
  grid-column: 1 / -1;
  text-align: center;
  padding: 3rem 0;
  color: #64748b;

  svg {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #cbd5e1;
  }

  h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    color: #475569;
  }
`;

const FridgeItems = () => {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('fridgeItems');
    return savedItems ? JSON.parse(savedItems) : [
      {
        id: 1,
        name: 'Organic Milk',
        quantity: 1,
        expiry: '2025-08-01',
        image: milkImage,
      },
      {
        id: 2,
        name: 'Free-range Eggs',
        quantity: 6,
        expiry: '2025-08-10',
        image: eggsImage,
      },
    ];
  });

  const [newItem, setNewItem] = useState({
    name: '',
    quantity: 1,
    expiry: '',
    image: null,
  });

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('fridgeItems', JSON.stringify(items));
  }, [items]);

  const calculateExpiryText = (expiry) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiryDate = new Date(expiry);
    const diffTime = expiryDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: `Expired ${Math.abs(diffDays)} days ago`, expired: true };
    if (diffDays <= 3) return { text: `Expires in ${diffDays} day${diffDays !== 1 ? 's' : ''}`, warning: true };
    if (diffDays <= 7) return { text: `Expires in ${diffDays} days`, warning: false };
    return { text: `Expires in ${diffDays} days`, expired: false, warning: false };
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.expiry) return;
    const id = new Date().getTime();
    setItems([...items, { ...newItem, id }]);
    setNewItem({ name: '', quantity: 1, expiry: '', image: null });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Check if image is too large (limit to 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Please select an image smaller than 2MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewItem((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const updateQuantity = (id, change) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Function to get appropriate image for common items
  const getItemImage = (item) => {
    if (item.image) return item.image;
    
    // Return default images for common items
    const itemName = item.name.toLowerCase();
    if (itemName.includes('milk')) return milkImage;
    if (itemName.includes('egg')) return eggsImage;
    
    return null;
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <Header>
          <h1>Smart Fridge Tracker</h1>
          <p>Keep track of your groceries and reduce food waste</p>
        </Header>

        <InputSection
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <InputGroup>
            <label htmlFor="item-name">Item Name</label>
            <Input
              id="item-name"
              type="text"
              placeholder="e.g. Milk, Eggs"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
          </InputGroup>

          <InputGroup>
            <label htmlFor="expiry-date">Expiry Date</label>
            <Input
              id="expiry-date"
              type="date"
              value={newItem.expiry}
              onChange={(e) => setNewItem({ ...newItem, expiry: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
            />
          </InputGroup>

          <InputGroup>
            <label>Upload Image</label>
            <FileInputWrapper>
              <FileInputLabel>
                <FiUpload />
                {newItem.image ? 'Image Selected' : 'Choose Image'}
              </FileInputLabel>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                capture="environment"
              />
            </FileInputWrapper>
          </InputGroup>

          <AddButton
            onClick={handleAddItem}
            disabled={!newItem.name || !newItem.expiry}
          >
            <FiPlusCircle /> Add Item
          </AddButton>
        </InputSection>

        <CardGrid>
          <AnimatePresence>
            {items.length === 0 ? (
              <EmptyState
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <FiCalendar />
                <h3>Your fridge is empty</h3>
                <p>Add items to start tracking</p>
              </EmptyState>
            ) : (
              items.map(item => {
                const { text, expired, warning } = calculateExpiryText(item.expiry);
                const itemImage = getItemImage(item);
                
                return (
                  <Card
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <DeleteButton onClick={() => removeItem(item.id)}>
                      <FiTrash2 />
                    </DeleteButton>

                    <CardImage hasImage={!!itemImage}>
                      {itemImage && <img src={itemImage} alt={item.name} />}
                    </CardImage>

                    <CardTitle>{item.name}</CardTitle>

                    <ExpiryText expired={expired} warning={warning}>
                      <FiCalendar /> {text}
                    </ExpiryText>

                    <QuantityControls>
                      <QuantityButton onClick={() => updateQuantity(item.id, -1)}>
                        <FiMinus />
                      </QuantityButton>
                      <QuantityValue>{item.quantity}</QuantityValue>
                      <QuantityButton onClick={() => updateQuantity(item.id, 1)}>
                        <FiPlus />
                      </QuantityButton>
                    </QuantityControls>
                  </Card>
                );
              })
            )}
          </AnimatePresence>
        </CardGrid>
      </Container>
    </>
  );
};

export default FridgeItems;