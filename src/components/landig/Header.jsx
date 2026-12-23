import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Button} from "@/components/ui/button.jsx";
import {Menu, X} from "lucide-react";
import SeletorTema from "@/components/SeletorTema.jsx";

export default function Header({ ocultarNavegacao = false }){

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ isAuthenticated] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: 'Serviços', href: "#services" },
    { label: 'Sobre', href: "#about" },
    { label: 'Contato', href: "#contacts" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50">
        <div className="container mx-auto px-4 py-10 flex items-center justify-between">

          {/**logo**/}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-linear-to-br from-blue-900 to-blue-700 rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg" style={{ fontFamily: "Poppins" }}>SCE</span>
            </div>
            <span className="font-bold text-foreground text-lg" style={{ fontFamily: "Poppins" }}>
              Sistema Consulta Escolar
            </span>
          </div>

          {/** navegacao desktop **/}
          { !ocultarNavegacao && (
            <nav className="hidden md:flex items-center gap-8">
              { navItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300
                  text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2">
            {/** desktop - botao de login **/}
            <div className="hidden md:block">
              { isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-foreground">Seja bem-vindo Cleber Garzaro</span>
                  <Button variant="outline">
                    Sair
                  </Button>
                </div>
              ) : (
                <Button className="rounded" onClick={() => navigate("/sign-in")}>
                  Entrar
                </Button>
              )}
            </div>

            {/**gerenciador de tema**/}
            <SeletorTema />

            {/** Mobile -  botao de menu **/}
            <Button
              variant="ghost"
              className="md:hidden p-2 hover:bg-muted rounded transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground"/>
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </Button>
          </div>
        </div>

        {/** navegacao mobile **/}
        { mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              { !ocultarNavegacao && navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground hover:bg-muted transition-colors py-2 text-sm font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              { isAuthenticated ? (
                <Button
                  variant="outline"
                  className="w-full mt-2"
                  onClick={() => {
                    setMobileMenuOpen(false)
                  }}
                >
                  Sair
                </Button>
              ) : (
                <Button
                  className="w-full mt-2"
                  onClick={() => {
                    navigate("/sign-in");
                    setMobileMenuOpen(true)
                  }}
                >
                  Entrar
                </Button>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
