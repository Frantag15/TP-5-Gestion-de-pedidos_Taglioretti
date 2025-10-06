import React, { useState } from 'react';

const OrderForm = ({ onAddOrder }) => {
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState([{ name: '', quantity: 1, price: 0 }]);
  const [error, setError] = useState('');

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    if (field === 'quantity' || field === 'price') {
      value = Number(value);
    }
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleAddItem = () => {
    setItems([...items, { name: '', quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (customer.length < 3) {
      setError('El nombre del cliente debe tener al menos 3 caracteres.');
      return;
    }

    for (const item of items) {
      if (!item.name) {
        setError('El nombre del producto no puede estar vacío.');
        return;
      }
      if (item.quantity <= 0) {
        setError('La cantidad del producto debe ser mayor a 0.');
        return;
      }
       if (item.price < 0) {
        setError('El precio del producto no puede ser negativo.');
        return;
      }
    }

    const newOrder = {
      id: Date.now(),
      customer,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      items,
    };

    onAddOrder(newOrder);
    setCustomer('');
    setItems([{ name: '', quantity: 1, price: 0 }]);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="order-form">
      <h3>Agregar Nuevo Pedido</h3>
      {error && <p className="error">{error}</p>}
      <div>
        <label>Cliente:</label>
        <input type="text" value={customer} onChange={(e) => setCustomer(e.target.value)} />
      </div>
      <h4>Productos:</h4>
      {items.map((item, index) => (
        <div key={index} className="item-input">
          <input
            type="text"
            placeholder="Nombre del producto"
            value={item.name}
            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
          />
          <h4>Cantidad:</h4>
          <input
            type="number"
            placeholder="Cantidad"
            value={item.quantity}
            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
          />
          <h4>Precio:</h4>
          <input
            type="number"
            placeholder="Precio"
            value={item.price}
            onChange={(e) => handleItemChange(index, 'price', e.target.value)}
          />
          <button type="button" onClick={() => handleRemoveItem(index)}>Eliminar</button>
        </div>
      ))}
      <button type="button" onClick={handleAddItem}>Agregar Producto</button>
      <button type="submit">Crear Pedido</button>
    </form>
  );
};

export default OrderForm;