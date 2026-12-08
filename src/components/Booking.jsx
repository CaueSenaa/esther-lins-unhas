import { useState } from 'react'
import './Booking.css'

function Booking() {
    const [nome, setNome] = useState('')
    const [servico, setServico] = useState('')
    const [data, setData] = useState('')

    function handleSubmit(evento) {
        evento.preventDefault()

        console.log('Valor da data:', data)

        const [ano, mes, dia] = data.split('-')
        const dataFormatada = `${dia}/${mes}/${ano}`

        const mensagem = `Olá, Esther! Gostaria de agendar um horário.

        Nome: ${nome}

        Serviço: ${servico}

        Data desejada: ${dataFormatada}`

        const numeroWhatsApp = import.meta.env.VITE_WHATSAPP_NUMBER

        if (!numeroWhatsApp) {
            alert('Não foi possível abrir o WhatsApp agora. Tente novamente mais tarde.')
            return
        }

        const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`

        console.log(linkWhatsApp)

        window.open(linkWhatsApp, '_blank')
        setNome('')
        setServico('')
        setData('')
    }
    return (
        <section id='contato' className='booking'>
            <div className='booking-header'>
                <p className='booking-label'>SEU MOMENTO DE CUIDADO</p>

                <h2>
                    Vamos agendar seu <span>horário?</span>
                </h2>

                <p className='booking-descripition'>
                    Escolha seu serviço desejado e infome a data.
                    Vamos combinar os detalhes pelo WhatsApp!
                </p>
            </div>

            <form className='booking-form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor="nome">Seu nome</label>
                    <input
                        type='text'
                        id='nome'
                        placeholder='Digite seu nome'
                        value={nome}
                        onChange={(evento) => setNome(evento.target.value)}
                        required
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor="servico">Serviço desejado</label>

                    <select
                        id='servico'
                        value={servico}
                        onChange={(evento) => setServico(evento.target.value)}
                        required
                    >
                        <option value="" disabled>
                            Selecione um serviço
                        </option>

                        <option value="Manicure + Pedicure">
                            Manicure + pedicure - R$ 55,00
                        </option>

                        <option value="Manicure">
                            Manicure - R$ 25,00
                        </option>

                        <option value="Pedicure">
                            Pedicure - R$ 30,00
                        </option>

                        <option value="Esmaltação das mãos">
                            Esmaltação das mãos - R$ 20,00
                        </option>

                        <option value="Esmaltação dos pés">
                            Esmaltação dos pés - R$ 20,00
                        </option>

                        <option value="Limpeza das mãos">
                            Limpeza das mãos - R$ 20,00
                        </option>

                        <option value="Limpeza dos pés">
                            Limpeza dos pés - R$ 20,00
                        </option>
                    </select>
                </div>

                <div className='form-group'>
                    <label htmlFor="data">Data desejada</label>

                    <input
                        type='date'
                        id='data'
                        value={data}
                        onChange={(evento) => setData(evento.target.value)}
                        min={new Date().toLocaleDateString('en-CA')}
                        required
                    />
                </div>

                <button type='submit' className='booking-button'>
                    Agendar pelo WhatsApp
                </button>
            </form>
        </section>
    )
}

export default Booking
