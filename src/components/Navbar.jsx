import './Navbar.css'
import logoEsther from '../assets/logo-esther.png'

function Navbar() {
    return (
     <header>
        <nav>
            <a href="#inicio" className="logo">
              <img src={logoEsther} alt="Esther Lins Unhas" />
            </a>

            <div className="nav-links">
                <a href="#inicio">Início</a>
                <a href="#servicos">Serviços</a>
                <a href="#trabalhos">Trabalhos</a>
                <a href="#contato">Contatos</a>
            </div>

            <a href="#contato" className="btn-agendar">
                Agendar Horário
            </a>
        </nav>
     </header>
    )
}

export default Navbar