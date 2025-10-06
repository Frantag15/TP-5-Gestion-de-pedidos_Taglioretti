import React from 'react';

const OrderItem = ({ order, index, onDelete, onStatusChange }) => {
  const getStatusLabel = (status) => {
    switch(status) {
      case 'pending': return 'Pendiente';
      case 'shipped': return 'Enviado';
      case 'delivered': return 'Entregado';
      default: return status;
    }
  };

  return (
    <div className="order-item">
      <button className="delete-btn" onClick={() => onDelete(order.id)}>&times;</button>
      <h3>Pedido #{index + 1}</h3>
      <p><strong>Cliente:</strong> {order.customer}</p>
      <p><strong>Fecha:</strong> {order.date}</p>
      <p><strong>Estado:</strong> <span>{getStatusLabel(order.status)}</span></p>
      <h4>Productos:</h4>
      <ul>
        {order.items.map((item, i) => (
          <li key={i}>
            {item.name} - Cantidad: {item.quantity} - Precio: ${item.price}
          </li>
        ))}
      </ul>
      <div className="status-buttons">
        <button
          className="status-btn pending"
          onClick={() => onStatusChange(order.id, 'pending')}
        >
          Pendiente
        </button>
        <button
          className="status-btn shipped"
          onClick={() => onStatusChange(order.id, 'shipped')}
        >
          Enviado
        </button>
        <button
          className="status-btn delivered"
          onClick={() => onStatusChange(order.id, 'delivered')}
        >
          Entregado
        </button>
      </div>
    </div>
  );
};

export default OrderItem;
