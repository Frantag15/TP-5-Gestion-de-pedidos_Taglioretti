import React from 'react';

const OrderStats = ({ orders }) => {
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const shippedOrders = orders.filter(order => order.status === 'shipped').length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

  return (
    <div className="order-stats">
      <h3>Estadísticas de Pedidos</h3>
      <p><strong>Total de Pedidos:</strong> {totalOrders}</p>
      <p><strong>Pendientes:</strong> {pendingOrders}</p>
      <p><strong>Enviados:</strong> {shippedOrders}</p>
      <p><strong>Entregados:</strong> {deliveredOrders}</p>
    </div>
  );
};

export default OrderStats;