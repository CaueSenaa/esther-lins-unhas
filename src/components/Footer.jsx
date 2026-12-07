import './Footer.css'
import logoEsther from '../assets/logo-esther.png'

function Footer() {
    return (
        <footer className='footer'>
            <div className='footer-content'>
                <div className='footer-brand'>
                    <img src={logoEsther} alt="Logo Esther Lins Unhas" />

                    <p>
                        Beleza em cada detalhe.
                        Cuidado e carinho em cada atendimento
                    </p>
                </div>

                <div className='footer-links'> 
                    <h3>Navegação</h3>

                    <a href="#inicio">Início</a>
                    <a href="#servicos">Serviços</a>
                    <a href="#trabalhos">Meus trabalhos</a>
                    <a href="#contato">Agendamento</a>
                </div>

                <div className='footer-contact'>
                    <h3>Entre em contato</h3>

                    <p>
                        Gostou do meu trabalho?
                        Vamos agendar seu momento de cuidado!
                    </p>

                    <a 
                        href='https://wa.me/5511943624078'
                        target='_blank'
                        rel='noopener noreferrer'
                    >
                        Fale comigo pelo WhatsApp
                    </a>
                </div>

                <div className='footer-bottom'>
                    <p>
                        © {new Date().getFullYear()} Sthe Nails.
                        Todos os direitos reservados.
                    </p>

                    <p>Feito com carinho 💜</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer


