import React from 'react';

const OrderItem = ({ order }) => {
  return (
    <div className="order-item">
      <h3>Pedido #{order.id}</h3>
      <p><strong>Cliente:</strong> {order.customer}</p>
      <p><strong>Fecha:</strong> {order.date}</p>
      <p><strong>Estado:</strong> {order.status}</p>
      <h4>Productos:</h4>
      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {item.name} - Cantidad: {item.quantity} - Precio: ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderItem;