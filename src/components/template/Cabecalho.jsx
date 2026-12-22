import React from 'react'
import Logo from "./Logo.jsx";
import MenuUsuario from "./MenuUsuario.jsx";
import SeletorTema from "@/components/SeletorTema.jsx";
import { Menu as MenuIcon, X as CloseIcon } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";

export default function Cabecalho({ className, menuAberto, onAlternarMenu }) {
  return (
    <header
      className={`
      w-full
      flex items-center
      px-2 sm:px-7 border-b border-border bg-background text-foreground
      justify-between
      ${ className }`}
    >
      <nav className="flex w-full justify-between items-center gap-1 sm:gap-4 boxed">
        <Logo />
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuAberto ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            aria-expanded={menuAberto}
            aria-controls="menu-navegacao-mobile"
            onClick={onAlternarMenu}
          >
            {menuAberto ? <CloseIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
          </Button>
          <SeletorTema />
          <MenuUsuario />
        </div>
      </nav>
    </header>
    )
}


// export default function Cabecalho({ className = "" }) {
//   return (
//     <header
//       className={`w-full bg-blue-700 text-white flex items-center justify-between px-6 ${className}`}
//     >
//       <h1 className="text-xl font-semibold">Meu Sistema</h1>
//       <nav className="space-x-4">
//         <a href="#" className="hover:underline">
//           Início
//         </a>
//         <a href="#" className="hover:underline">
//           Sobre
//         </a>
//       </nav>
//     </header>
//   )
// }
