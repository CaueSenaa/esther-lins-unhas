import './Hero.css'
import imagemUnhas from '../assets/unhas-esther.jpeg'

function Hero() {
    return (
        <section id="inicio" className="hero">
            <div className="hero-content">
                <p>BELEZA EM CADA DETALHE</p>

                <h1>
                    Suas unhas merecem
                    <span> esse cuidado.</span>
                </h1>

                <p>
                    Realce sua beleza com um cuidado especial
                    e unhas feitas para você.
                </p>

                <a href="#contato" className="btn-agendar">
                    Agendar horário
                </a>
            </div>

            <img
                className='hero-image'
                src={imagemUnhas} 
                alt="Mãos esmaltadas em tom magenta" 
            />
        </section>
    )
}

export default Hero