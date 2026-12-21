import {useNavigate} from "react-router-dom";
import {UserRound} from "lucide-react";
import {Button} from "@/components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu.jsx";
import {useAuth} from "@/auth/useAuth.jsx";
import * as messages from "@/components/toastr/toastr.js";

export default function MenuUsuario() {
  const {loggedUser, logout} = useAuth();
  const email = loggedUser?.email;
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/", {replace: true});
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
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          Configuração
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleLogout}>
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
