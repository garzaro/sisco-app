import {Tooltip} from "@mui/material";

export default function Footer (){
  const anoAtual = new Date().getFullYear();
  return(
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-16">
        {/** conteudo principal de o rodapé **/}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/** brand **/}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-16 h-12 bg-primary rounded flex items-center
               justify-center "
              >
                <span className="text-primary-foreground font-bold"> SCE </span>
              </div>
              <span className="text-muted-foreground text-lg font-bold"> Sistema Consulta Escolar </span>
            </div>
            <p className="text-muted-foreground text-sm">Seu sistema de acompanhamento tecnologica escolar</p>
          </div>

          {/** produto **/}
          <div>
            <h4 className="font-bold text-foreground mb-4">Produto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#services" className="hover:text-foreground transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-foreground transition-colors">
                  Sobre
                </a>
              </li>
            </ul>
          </div>

          {/** Company **/}
          <div>
            <h4 className="font-bold text-foreground mb-4"> Empresa </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="" className="hover:text-foreground transition-colors">
                  Sobre Nós
                </a>
              </li>

              <li>
                <a href="" className="hover:text-foreground transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/** legal **/}
          <div>
            <h4 className="font-bold text-foreground mb-4"> Legal </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="" className="hover:text-foreground transition-colors">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="" className="hover:text-foreground transition-colors">
                  Termos de Serviço
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Segurança
                </a>
              </li>
              <li>
                <a href="" className="hover:text-foreground transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/** divider **/}
        <div className="border-t border-border pt-8">
          {/** bottom section **/}
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; { anoAtual } Sistema de Consulta Escolar. Todos os direitos tortos. </p>
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground
            gap-6 mt-4 md:mt-0"
            >
              <Tooltip title="Professor Dougllas Sousa">
                <a
                  href="https://github.com/cursodsousa" target="_blank" className="hover:text-foreground
                  transition-colors"
                >
                  Github
                </a>
                </Tooltip>

              <Tooltip title="Professor Dougllas Sousa">
                <a href="https://github.com/dougllasfps" target="_blank" className="hover:text-foreground
              transition-colors"
                >
                  Aprendizagem
                </a>
              </Tooltip>

              <a href="#" className="hover:text-foreground transition-colors"> Facebook </a>
              <a href="#" className="hover:text-foreground transition-colors"> LinkedIn </a>
              <a href="#" className="hover:text-foreground transition-colors"> Instagram </a>
              <a href="#" className="hover:text-foreground transition-colors"> Youtube </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}