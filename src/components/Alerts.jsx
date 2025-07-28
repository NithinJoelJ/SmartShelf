import React, { useState, useEffect } from 'react';
import { 
  FaExclamation, 
  FaTimes, 
  FaPills, 
  FaRegBell, 
  FaRegClock, 
  FaShoppingCart, 
  FaTrash, 
  FaPlus,
  FaCheck
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { createGlobalStyle } from 'styled-components';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Global styles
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

  .Toastify__toast {
    border-radius: 0.5rem;
    font-family: 'Inter', sans-serif;
  }
`;

// Styled components
const AlertsContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const SectionHeader = styled.div`
  margin-bottom: 2.5rem;
  text-align: center;

  h2 {
    font-size: 2.25rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 0.5rem;
    background: linear-gradient(90deg, #ef4444, #f97316);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    color: #64748b;
    font-size: 1.1rem;
  }
`;

const AlertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const AlertCard = styled(motion.div)`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.5rem;
  align-items: center;
  transition: all 0.3s ease;
  border-left: 4px solid ${props => {
    if (props.variant === 'danger') return '#ef4444';
    if (props.variant === 'warning') return '#f59e0b';
    return '#6366f1';
  }};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
`;

const AlertIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: white;
  background: ${props => {
    if (props.variant === 'danger') return '#ef4444';
    if (props.variant === 'warning') return '#f59e0b';
    return '#6366f1';
  }};
`;

const AlertContent = styled.div`
  h4 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.5rem;
  }

  p {
    color: #64748b;
    font-size: 0.9375rem;
    line-height: 1.5;
  }
`;

const AlertActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 180px;
`;

const AlertButton = styled(motion.button)`
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &.outline {
    background: transparent;
    border: 1px solid #e2e8f0;
    color: #64748b;

    &:hover {
      background: #f1f5f9;
    }
  }

  &.primary {
    background: ${props => {
      if (props.variant === 'danger') return '#ef4444';
      if (props.variant === 'warning') return '#f59e0b';
      return '#6366f1';
    }};
    color: white;
    border: none;

    &:hover {
      background: ${props => {
        if (props.variant === 'danger') return '#dc2626';
        if (props.variant === 'warning') return '#d97706';
        return '#4f46e5';
      }};
    }
  }
`;

const EmptyState = styled.div`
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

const Alerts = () => {
  // Load alerts from localStorage or use default
  const [alerts, setAlerts] = useState(() => {
    const savedAlerts = localStorage.getItem('inventoryAlerts');
    return savedAlerts ? JSON.parse(savedAlerts) : [
      {
        id: 1,
        title: 'Organic Milk expiring soon',
        message: 'Your Organic Milk will expire in 2 days. Consider consuming it soon or freezing it.',
        variant: 'warning',
        icon: 'exclamation',
        actions: [
          { label: 'Remind Later', icon: 'clock', type: 'outline' },
          { label: 'Add to Shopping List', icon: 'cart', type: 'primary' }
        ],
        itemId: 'milk-001',
        expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        title: 'Greek Yogurt expired',
        message: 'Your Greek Yogurt expired 3 days ago. Please dispose of it properly.',
        variant: 'danger',
        icon: 'times',
        actions: [
          { label: 'Ignore', icon: 'times', type: 'outline' },
          { label: 'Remove from Inventory', icon: 'trash', type: 'primary' }
        ],
        itemId: 'yogurt-002',
        expiryDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        title: 'Vitamin C running low',
        message: 'You have only 5 Vitamin C tablets left. Based on your usage, you\'ll run out in 5 days.',
        variant: 'warning',
        icon: 'pills',
        actions: [
          { label: 'Remind Tomorrow', icon: 'clock', type: 'outline' },
          { label: 'Order Now', icon: 'plus', type: 'primary' }
        ],
        itemId: 'vitamin-003',
        quantity: 5
      }
    ];
  });

  // Save alerts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('inventoryAlerts', JSON.stringify(alerts));
  }, [alerts]);

  // Icon mapping
  const iconComponents = {
    exclamation: <FaExclamation />,
    times: <FaTimes />,
    pills: <FaPills />,
    clock: <FaRegClock />,
    cart: <FaShoppingCart />,
    trash: <FaTrash />,
    plus: <FaPlus />,
    check: <FaCheck />
  };

  // Handle button actions
  const handleAction = (alertId, actionType, itemId) => {
    let updatedAlerts = [...alerts];
    const alertIndex = updatedAlerts.findIndex(a => a.id === alertId);
    
    if (alertIndex === -1) return;

    const alert = updatedAlerts[alertIndex];

    switch(actionType) {
      case 'Remind Later':
        // Set reminder for 12 hours later
        updatedAlerts[alertIndex] = {
          ...alert,
          snoozedUntil: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString()
        };
        toast.success(`Reminder set for 12 hours from now`);
        break;

      case 'Add to Shopping List':
        // In a real app, you would add to shopping list here
        updatedAlerts = updatedAlerts.filter(a => a.id !== alertId);
        toast.success(`${alert.title.split(' ')[0]} added to shopping list`);
        break;

      case 'Ignore':
        updatedAlerts = updatedAlerts.filter(a => a.id !== alertId);
        toast.info('Alert ignored');
        break;

      case 'Remove from Inventory':
        // In a real app, you would remove from inventory here
        updatedAlerts = updatedAlerts.filter(a => a.id !== alertId);
        toast.success(`${alert.title.split(' ')[0]} removed from inventory`);
        break;

      case 'Remind Tomorrow':
        // Set reminder for 24 hours later
        updatedAlerts[alertIndex] = {
          ...alert,
          snoozedUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        };
        toast.success(`Reminder set for tomorrow`);
        break;

      case 'Order Now':
        // In a real app, you would initiate order here
        updatedAlerts = updatedAlerts.filter(a => a.id !== alertId);
        toast.success(`Order placed for ${alert.title.split(' ')[0]}`);
        break;

      default:
        break;
    }

    setAlerts(updatedAlerts);
  };

  // Filter out snoozed alerts
  const activeAlerts = alerts.filter(alert => {
    if (!alert.snoozedUntil) return true;
    return new Date(alert.snoozedUntil) < new Date();
  });

  return (
    <>
      <GlobalStyle />
      <AlertsContainer id="alerts">
        <SectionHeader>
          <h2>Your Alerts</h2>
          <p>Important notifications about your inventory</p>
        </SectionHeader>

        {activeAlerts.length > 0 ? (
          <AlertList>
            <AnimatePresence>
              {activeAlerts.map(alert => (
                <AlertCard
                  key={alert.id}
                  variant={alert.variant}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <AlertIcon variant={alert.variant}>
                    {iconComponents[alert.icon]}
                  </AlertIcon>

                  <AlertContent>
                    <h4>{alert.title}</h4>
                    <p>{alert.message}</p>
                    {alert.expiryDate && (
                      <small>
                        Expiry: {new Date(alert.expiryDate).toLocaleDateString()}
                      </small>
                    )}
                  </AlertContent>

                  <AlertActions>
                    {alert.actions.map((action, index) => (
                      <AlertButton
                        key={index}
                        className={action.type}
                        variant={alert.variant}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAction(alert.id, action.label, alert.itemId)}
                      >
                        {iconComponents[action.icon]}
                        {action.label}
                      </AlertButton>
                    ))}
                  </AlertActions>
                </AlertCard>
              ))}
            </AnimatePresence>
          </AlertList>
        ) : (
          <EmptyState>
            <FaRegBell />
            <h3>No alerts right now</h3>
            <p>You're all caught up with your inventory</p>
          </EmptyState>
        )}
      </AlertsContainer>
    </>
  );
};

export default Alerts;