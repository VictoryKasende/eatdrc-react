import React from 'react';
import { useAppContext } from '../../context/AppContext';

const ManageCustomers = () => {
  const { getCustomers, deleteCustomer } = useAppContext();
  const customers = getCustomers();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Gestion des Clients</h2>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {customers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Téléphone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date d'inscription
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {customers.map((customer, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {customer.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(customer.registeredAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          if (window.confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
                            deleteCustomer(index);
                          }
                        }}
                        className="text-red-600 hover:text-red-900"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-center text-gray-500">
            Aucun client inscrit
          </div>
        )}
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="bg-amber-500 text-white p-3 rounded-lg mr-4">
              <i className="fas fa-users text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{customers.length}</h3>
              <p className="text-gray-600">Total Clients</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="bg-amber-600 text-white p-3 rounded-lg mr-4">
              <i className="fas fa-user-plus text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {customers.filter(c => {
                  const registeredDate = new Date(c.registeredAt);
                  const today = new Date();
                  return registeredDate.toDateString() === today.toDateString();
                }).length}
              </h3>
              <p className="text-gray-600">Nouveaux aujourd'hui</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="bg-amber-700 text-white p-3 rounded-lg mr-4">
              <i className="fas fa-calendar text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {customers.filter(c => {
                  const registeredDate = new Date(c.registeredAt);
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return registeredDate >= weekAgo;
                }).length}
              </h3>
              <p className="text-gray-600">Cette semaine</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCustomers;
