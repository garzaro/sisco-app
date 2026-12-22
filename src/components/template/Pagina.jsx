import React, { useState } from "react"
import Cabecalho from "./Cabecalho.jsx"
import Menu from "./Menu.jsx"
import Rodape from "./Rodape.jsx"
import {Outlet} from "react-router-dom";

/**
 * Componente principal da pagina
 *
 * TODO: Implementar Template da pagina
 * [x] Estrutura basica da aplicação
 * [] A partir dai vamos trazer os detalhes e a estruturacao da pagina padrao
 * [] Pagina recebe props de children
 * [x] cabeçalho
 * [x] rodape
 * [x] Menu na esquerda
 * [x] conteudo a direita
 * **/

export default function Pagina({ children }) {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="flex flex-col min-h-screen">
      <Cabecalho
        className="min-h-20"
        menuAberto={menuAberto}
        onAlternarMenu={() => setMenuAberto((aberto) => !aberto)}
      />
      <div
        id="menu-navegacao-mobile"
        className={`${menuAberto ? "block" : "hidden"} lg:hidden`}
      >
        <Menu
          className="w-full border-b border-border"
          onNavigate={() => setMenuAberto(false)}
        />
      </div>
      <div className="flex flex-1 boxed">
        <Menu className="hidden lg:block lg:w-64 xl:w-72" />
        <main className="flex-1 bg-background p-4 text-foreground">
          {children}
          <Outlet />
        </main>
      </div>
      <Rodape className="px-7 py-4" />
    </div>
  )
}

// export default function Pagina({ children }) {
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Cabeçalho */}
//       <Cabecalho className="h-20" />
//
//       {/* Corpo da página */}
//       <div className="flex flex-1">
//         {/* Menu lateral */}
//         <Menu className="hidden lg:block lg:w-64 xl:w-72" />
//
//         {/* Conteúdo principal */}
//         <main className="flex-1 bg-zinc-800 text-white p-6">
//           {children}
//         </main>
//       </div>
//
//       {/* Rodapé */}
//       <Rodape className="h-14" />
//     </div>
//   )
// }

/**
 * +-----------------------------------------------------+
 * |                    Cabeçalho                        |
 * +------------------+----------------------------------+
 * |      Menu        |      Conteúdo principal          |
 * |                  |                                  |
 * | (hidden mobile)  |                                  |
 * +------------------+----------------------------------+
 * |                     Rodapé                          |
 * +-----------------------------------------------------+
 *
 * **/
