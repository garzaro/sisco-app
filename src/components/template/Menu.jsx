import React from 'react'
import MenuGrupo from "./MenuGrupo.jsx";
import MenuItem from "./MenuItem.jsx";

export default function Menu({className = '', onNavigate}) {
  return (
    <aside className={`py-7 px-7 bg-background text-foreground border-r border-border ${className}`}>
      <nav className="flex flex-col gap-4">

        <MenuGrupo label="Escola">
          <MenuItem onClick={onNavigate} label="Consultar" />
          <MenuItem onClick={onNavigate} label="Cadastrar" to="/cadastrar-escola"/>
        </MenuGrupo>

        <MenuGrupo label="Diretor">
          <MenuItem onClick={onNavigate} label="Consultar" />
          <MenuItem onClick={onNavigate} label="Cadastrar" to="cadastrar-diretor"/>
        </MenuGrupo>

        <MenuGrupo label="Provedor">
          <MenuItem onClick={onNavigate} label="Consultar" />
          <MenuItem onClick={onNavigate} label="Cadastrar" to="cadastrar-provedor" />
        </MenuGrupo>

        <MenuGrupo label="Usuario">
          <MenuItem onClick={onNavigate} label="Cadastrar" to="cadastrar-usuario" />
          <MenuItem onClick={onNavigate} label="Login" to="login-form" />
        </MenuGrupo>
        
      </nav>
    </aside>
    )
}

// export default function Menu({ className = "" }) {
//   return (
//     <aside
//       className={`bg-zinc-900 text-white p-4 space-y-3 ${className}`}
//     >
//       <nav className="flex flex-col space-y-2">
//         <a href="#" className="hover:bg-zinc-700 p-2 rounded">
//           Dashboard
//         </a>
//         <a href="#" className="hover:bg-zinc-700 p-2 rounded">
//           Usuários
//         </a>
//         <a href="#" className="hover:bg-zinc-700 p-2 rounded">
//           Configurações
//         </a>
//       </nav>
//     </aside>
//   )
// }
