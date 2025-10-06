import React from 'react';

const OrderFilter = ({ selectedStatus, onStatusChange }) => {
  return (
    <div className="order-filter">
      <label htmlFor="status-filter">Filtrar por estado: </label>
      <select id="status-filter" value={selectedStatus} onChange={e => onStatusChange(e.target.value)}>
        <option value="all">Todos</option>
        <option value="pending">Pendiente</option>
        <option value="shipped">Enviado</option>
        <option value="delivered">Entregado</option>
      </select>
    </div>
  );
};

export default OrderFilter;