import React from "react";
import Chart from "./chart"; // Importa o gráfico

const Dashboard = () => {
  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      {/* Cabeçalho */}
      <header className="flex flex-col md:flex-row md:justify-between md:items-center bg-white p-4 shadow rounded-lg mb-6 gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
          Painel de Controle
        </h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full md:w-auto">
          Nova Ação
        </button>
      </header>

      {/* Layout principal */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Barra lateral */}
        <aside className="hidden md:block md:w-1/4 bg-white shadow p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Menu</h2>
          <ul className="space-y-2">
            <li className="hover:text-blue-600 cursor-pointer">Dashboard</li>
            <li className="hover:text-blue-600 cursor-pointer">Relatórios</li>
            <li className="hover:text-blue-600 cursor-pointer">Usuários</li>
            <li className="hover:text-blue-600 cursor-pointer">
              Configurações
            </li>
          </ul>
        </aside>

        {/* Conteúdo principal */}
        <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold mb-2">Vendas</h3>
            <p className="text-2xl sm:text-3xl font-semibold text-green-600">
              R$ 12.500
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold mb-2">Usuários Ativos</h3>
            <p className="text-2xl sm:text-3xl font-semibold text-blue-600">
              1.240
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold mb-2">Suporte</h3>
            <p className="text-2xl sm:text-3xl font-semibold text-red-600">
              58 Tickets
            </p>
          </div>

          {/* Card 4 com gráfico */}
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition sm:col-span-2 lg:col-span-3">
            <h3 className="text-lg font-bold mb-2">Gráfico de Atividades</h3>
            <Chart />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
