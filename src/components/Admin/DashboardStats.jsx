import React from 'react';
import { useAppContext } from '../../context/AppContext';

const DashboardStats = () => {
  const { visitors, getReservations, getCustomers, getOrders, getTotalRevenue } = useAppContext();
  
  const reservations = getReservations();
  const customers = getCustomers();
  const orders = getOrders();
  const revenue = getTotalRevenue();

  const stats = [
    {
      title: 'Visiteurs Aujourd\'hui',
      value: visitors,
      icon: 'fas fa-eye',
      color: 'bg-amber-500'
    },
    {
      title: 'Réservations',
      value: reservations.length,
      icon: 'fas fa-calendar-check',
      color: 'bg-amber-600'
    },
    {
      title: 'Clients Inscrits',
      value: customers.length,
      icon: 'fas fa-users',
      color: 'bg-amber-700'
    },
    {
      title: 'Chiffre d\'Affaires',
      value: `${revenue.toLocaleString()} FC`,
      icon: 'fas fa-dollar-sign',
      color: 'bg-amber-800'
    }
  ];

  const recentReservations = reservations.slice(-5);
  const recentOrders = orders.slice(-5);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Tableau de Bord</h2>
      
      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-amber-500 hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className={`${stat.color} text-white p-3 rounded-lg mr-4`}>
                <i className={`${stat.icon} text-xl`}></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{stat.value}</h3>
                <p className="text-gray-600">{stat.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Réservations récentes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Réservations Récentes</h3>
          {recentReservations.length > 0 ? (
            <div className="space-y-3">
              {recentReservations.map((reservation, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{reservation.name}</p>
                    <p className="text-sm text-gray-600">{reservation.date} à {reservation.time}</p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-sm">
                    {reservation.guests} pers.
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucune réservation récente</p>
          )}
        </div>

        {/* Commandes récentes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Commandes Récentes</h3>
          {recentOrders.length > 0 ? (
            <div className="space-y-3">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Commande #{order.id}</p>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                    {order.total} FC
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucune commande récente</p>
          )}
        </div>
      </div>

      {/* Graphique des ventes (placeholder) */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Évolution des Ventes</h3>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Graphique des ventes (à implémenter avec Chart.js)</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
