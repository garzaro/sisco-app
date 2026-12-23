import {Tooltip} from "@mui/material";

export default function FooterRedefinicaoSenha() {
  const anoAtual = new Date().getFullYear();
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            <Tooltip title="Professor Dougllas Sousa">
              <a
                href="https://github.com/cursodsousa" target="_blank" rel="noopener noreferrer" className="hover:text-foreground
                transition-colors"
              >
                Github
              </a>
            </Tooltip>

            <Tooltip title="Professor Dougllas Sousa">
              <a href="https://github.com/dougllasfps" target="_blank" rel="noopener noreferrer" className="hover:text-foreground
              transition-colors"
              >
                Aprendizagem
              </a>
            </Tooltip>

            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"> Facebook </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"> LinkedIn </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"> Instagram </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"> Youtube </a>
          </div>
          <p>&copy; {anoAtual} - Sistema de Consulta Escolar. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
