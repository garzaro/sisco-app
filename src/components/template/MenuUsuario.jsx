import React from 'react'
import {
  Button,
} from "@/components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from "../ui/dropdown-menu.jsx";
import {ChevronRightIcon, UserRound} from "lucide-react";
import {useAuth} from "@/auth/useAuth.jsx";
import * as messages from "@/components/toastr/toastr.js";


/**
 * to-list
 * [] APos o logout o token XSRF continua no navegador.
 * [] Ao fazer logout o token XSRF deve ser removido do navegador.
 * **/

export default function MenuUsuario() {
  const {loggedUser, logout} = useAuth();
  const email = loggedUser?.email;

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      messages.errorSaveMessage("Não foi possível encerrar a sessão. Tente novamente.");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          aria-label={email ? `Conta de ${email}` : "Abrir menu da conta"}
        >
          <UserRound />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end">
        <DropdownMenuLabel className="break-all">
          {email || "Usuário"}
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Perfil
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>

          <DropdownMenuItem>
            Configurações
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Suporte</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={handleLogout}>
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
  }
