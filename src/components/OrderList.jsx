import React from 'react';
import OrderItem from './OrderItem';

const OrderList = ({ orders, setOrders }) => {
  const deleteOrder = (id) => {
    setOrders(prev => prev.filter(order => order.id !== id));
  };

  const updateStatus = (id, status) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <div className="order-list">
      {orders.map((order, index) => (
        <OrderItem
          key={order.id}
          order={order}
          index={index}
          onDelete={deleteOrder}
          onStatusChange={updateStatus}
        />
      ))}
    </div>
  );
};

export default OrderList;
