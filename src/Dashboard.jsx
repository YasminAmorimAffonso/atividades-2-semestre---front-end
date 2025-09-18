
import "./Dashboard.css";

const Dashboard = () => {

  return(

    <div className="min-h-screen bg-gray-100 flex flex-col">

      <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">

        <h1 className="text-2x1 font-bold">Painel Administrativo</h1> {/* ← text-2x1 = fonte grande */}

        <nav className="flex gap-4"> {/* ← Gap = espaçamento entre elementos */}

          <a href="#" className="hover:underline">Início</a>

          <a href="#" className="hover:underline">Usuários</a>

          <a href="#" className="hover:underline">Relatórios</a>

        </nav>


      </header>


      {/* Layout com menu lateral */}

      <div className="flex flex-1"> {/* ← Flex-1 = faz com que a div ocupe todo o espaço depois do cabeçalho */}

        {/* Menu lateral */}

        <aside className="w-64 bg-white p-6 border-r hidden md:block"> {/* ← border-r = borda à direita */}

          <ul className="space-y-4"> {/* ← space-y-4 = espaçamento vertical entre items*/}

            <li><a href="#" className="block p-2 rounded hover: bg-gray-100"></a></li>

            <li><a href="#" className="block p-2 rounded hover: bg-gray-100"></a></li>

            <li><a href="#" className="block p-2 rounded hover: bg-gray-100"></a></li>

          </ul>

        </aside>

        {/* Conteúdo Principal */}

        <main className="flex-1 p-6">

          <h2 className="text-xl font-semibold mb-6">Resumo</h2>

          {/* Grid de Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg+:grid-cols-3 gap-6"> {/* ← grid = serve para indicar que está sendo usado o grid */}

            

          </div>

        </main>

      </div>


    </div>


  );

};


export default Dashboard;