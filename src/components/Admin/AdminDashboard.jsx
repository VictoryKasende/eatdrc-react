import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import DashboardStats from './DashboardStats';
import ManageMenu from './ManageMenu';
import ManageReservations from './ManageReservations';
import ManageCustomers from './ManageCustomers';
import ManageOrders from './ManageOrders';

const AdminDashboard = () => {
  const { user, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState('stats');

  const tabs = [
    { id: 'stats', name: 'Statistiques', icon: 'fas fa-chart-bar' },
    { id: 'menu', name: 'Gestion Menu', icon: 'fas fa-utensils' },
    { id: 'reservations', name: 'Réservations', icon: 'fas fa-calendar-alt' },
    { id: 'customers', name: 'Clients', icon: 'fas fa-users' },
    { id: 'orders', name: 'Commandes', icon: 'fas fa-shopping-cart' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'stats':
        return <DashboardStats />;
      case 'menu':
        return <ManageMenu />;
      case 'reservations':
        return <ManageReservations />;
      case 'customers':
        return <ManageCustomers />;
      case 'orders':
        return <ManageOrders />;
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header du Dashboard */}
      <header className="bg-white shadow-md border-b-2 border-amber-200">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center">
            <i className="fas fa-utensils text-2xl text-amber-600 mr-3"></i>
            <h1 className="text-xl font-bold text-gray-800">EatDRC - Dashboard Admin</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Bienvenue, {user.name}</span>
            <button
              onClick={logout}
              className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition duration-300 font-medium"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white shadow-md min-h-screen border-r-2 border-amber-100">
          <div className="p-4">
            <ul className="space-y-2">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition duration-300 flex items-center font-medium ${
                      activeTab === tab.id
                        ? 'bg-amber-100 text-amber-800 border-l-4 border-amber-600 shadow-sm'
                        : 'text-gray-600 hover:bg-amber-50 hover:text-amber-700'
                    }`}
                  >
                    <i className={`${tab.icon} mr-3`}></i>
                    {tab.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Contenu principal */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
