import React, { useState } from 'react';
import { initialOrders } from '../data';
import OrderList from './OrderList';
import OrderFilter from './OrderFilter';
import OrderStats from './OrderStats';
import OrderForm from './OrderForm';

const Dashboard = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [statusFilter, setStatusFilter] = useState('all');

  const handleStatusChange = (status) => {
    setStatusFilter(status);
  };

  const handleAddOrder = (newOrder) => {
    setOrders([...orders, newOrder]);
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(order => order.status === statusFilter);

  return (
    <div className="dashboard">
      <h1>Dashboard de Pedidos</h1>
      <OrderStats orders={orders} />
      <OrderForm onAddOrder={handleAddOrder} />
      <OrderFilter selectedStatus={statusFilter} onStatusChange={handleStatusChange} />
      <OrderList orders={filteredOrders} setOrders={setOrders} />
    </div>
  );
};

export default Dashboard;