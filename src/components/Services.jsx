import './Services.css'

function Services() {
    return (
        <section id="servicos" className="services">
            <div className="services-header">
                <p className="services-label">O QUE OFERECEMOS</p>

                <h2>
                    Nossos <span>serviços</span>
                </h2>

                <p className="services-description">
                    Da esmaltação à finalização, cada detalhe é pensado
                    para deixar suas mãos e seus pés ainda mais bonitos.
                </p>
            </div>

            <div className="services-list">
                <article className="service-card">
                    <h3>Manicure</h3>
                    <p>Cuidado e beleza para suas mãos.</p>
                    <span className="service-price">R$ 25,00</span>
                </article>

                <article className="service-card">
                    <h3>Pedicure</h3>
                    <p>Delicadeza e cuidado para seus pés.</p>
                    <span className="service-price">R$ 30,00</span>
                </article>

                <article className="service-card">
                    <h3>Manicure + Pedicure</h3>
                    <p>Um cuidado completo para mãos e pés.</p>
                    <span className="service-price">R$ 55,00</span>
                </article>

                <article className="service-card">
                    <h3>Somente esmaltação</h3>
                    <div className="service-details">
                        <p>Mãos <strong>R$ 20,00</strong></p>
                        <p>Pés <strong>R$ 20,00</strong></p>
                    </div>
                </article>

                <article className="service-card">
                    <h3>Somente limpeza</h3>
                    <div className="service-details">
                        <p>Mãos <strong>R$ 20,00</strong></p>
                        <p>Pés <strong>R$ 20,00</strong></p>
                    </div>
                </article>
            </div>

        </section>
    )
}

export default Services



