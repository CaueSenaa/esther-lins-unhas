
import './Gallery.css'

import manicure01 from '../assets/manicure-01.jpeg'
import manicure02 from '../assets/manicure-02.jpeg'
import pedicure01 from '../assets/pedicure-01.jpeg'
import pedicureAntes from '../assets/pedicure-antes.jpeg'
import pedicureDepois from '../assets/pedicure-depois.jpeg'

const trabalhos = [
    {
        imagem: manicure01,
        categoria: 'Manicure',
    },
    {
        imagem: manicure02,
        categoria: 'Manicure'
    },
    {
        imagem: pedicure01,
        categoria: 'Pedicure',
    },
]

const comparacaopedicure = {
    antes: pedicureAntes,
    depois: pedicureDepois,
}

function Gallery(){
    return (
        <section id="trabalhos" className='gallery'>
            <div className='gallery-header'>
                <p className='gallery-label'>UM POUCO DO NOSSO TRABALHO</p>

                <h2>
                    Beleza em cada <span>detalhe</span>
                </h2>

                <p className='gallery-description'>
                    Confira alguns dos trabalhos realizados com carinho e dedicação
                </p>
            </div>

            <div className='gallery-grid'>
                {trabalhos.map((trabalho, index) => (
                    <article className='gallery-item' key={index}>
                        <img 
                            src={trabalho.imagem}
                            alt={`${trabalho.categoria} realizada por Esther Lins`}
                        />
                    </article>
                ))}
            </div>

            <div className='gallery-comparison'>
                <div className='comparison-header'>
                    <h3>antes e <span>depois</span></h3>
                    <p>O cuidado faz toda a diferença.</p>
                </div>

                <div className='comparison-grid'>
                    <article className='comparison-item'>
                        <img 
                            src={comparacaopedicure.antes}
                            alt="Pés antes do cuidado"
                        />
                        <span>Antes</span>
                    </article>

                    <article className='comparison-item'>
                        <img 
                            src= {comparacaopedicure.depois}
                            alt="Pés depois do cuidado" 
                            />
                            <span>Depois</span>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Gallery