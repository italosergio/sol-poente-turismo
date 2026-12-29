import { useState, type FormEvent } from 'react';
import { empresa, experiencias, galeria, wa } from './data/empresa';
import Lightbox from './components/Lightbox';

const WhatsIcon = () => (
  <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
    <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.9 16.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4-4.9-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1Z" />
  </svg>
);

export default function App() {
  const [foto, setFoto] = useState<number | null>(null);
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [pessoas, setPessoas] = useState('2');
  const [interesse, setInteresse] = useState('Dunas e lagoas');

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Olá, Sol Poente Turismo! Sou ${nome || 'visitante'} e quero conhecer os Lençóis Maranhenses. Interesse: ${interesse}. Data: ${data || 'a combinar'}. Pessoas: ${pessoas}. Pode me passar valores e horários?`;
    window.open(wa(msg), '_blank');
  };

  return (
    <>
      <header className="topo">
        <a className="marca" href="#inicio" aria-label="Sol Poente Turismo — início">
          <img src="/images/logo-sol-poente.webp" alt="" width="44" height="44" />
          <span>
            <strong>Sol Poente</strong>
            <small>TURISMO · BARREIRINHAS/MA</small>
          </span>
        </a>
        <nav>
          <a href="#experiencias">Experiências</a>
          <a href="#galeria">Galeria</a>
          <a href="#contato">Contato</a>
          <a className="btn btn-pequeno" href={wa('Olá, Sol Poente Turismo! Quero conhecer os Lençóis Maranhenses. Pode me passar informações?')} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <picture>
            <source media="(max-width: 720px)" srcSet="/images/hero-mobile.webp" />
            <img className="hero-foto" src="/images/hero-por-do-sol.webp" alt="Pôr do sol sobre lagoa e dunas dos Lençóis Maranhenses" fetchPriority="high" />
          </picture>
          <div className="hero-veu" />
          <div className="hero-texto">
            <p className="hero-kicker">Guia turístico · Barreirinhas — Maranhão</p>
            <h1>Venha conhecer<br />os <em>Lençóis</em><br />Maranhenses</h1>
            <p className="hero-sub">
              Dunas, lagoas e o pôr do sol mais bonito do Maranhão — com quem conhece
              cada caminho da areia. Traga a família e os amigos.
            </p>
            <div className="hero-acoes">
              <a className="btn" href={wa('Olá, Sol Poente Turismo! Quero conhecer os Lençóis Maranhenses. Pode me passar valores e horários?')} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
              <a className="btn btn-claro" href="#experiencias">Ver experiências</a>
            </div>
          </div>
          <p className="hero-rodape">{empresa.whatsappDisplay} · {empresa.instagramHandle}</p>
        </section>

        <section className="manifesto">
          <p>
            Aqui tem <strong>dunas e lagoas</strong> que mudam com o vento, rio que leva
            até o mar e um fim de tarde que pinta tudo de laranja. A Sol Poente recebe
            você em Barreirinhas e monta o passeio no seu ritmo —{' '}
            <strong>valor e horários sob consulta</strong>, direto no WhatsApp.
          </p>
        </section>

        <section id="experiencias" className="secao">
          <div className="secao-cabeca">
            <span>01</span>
            <h2>Um dia nos Lençóis</h2>
            <p>Três jeitos de viver a paisagem — combine do seu jeito.</p>
          </div>
          <div className="trilha">
            {experiencias.map((exp, i) => (
              <article key={exp.id} className={i % 2 ? 'exp invertida' : 'exp'}>
                <figure>
                  <img src={exp.imagem} alt={exp.alt} loading="lazy" />
                  <figcaption>{exp.hora}</figcaption>
                </figure>
                <div>
                  <h3>{exp.titulo}</h3>
                  <p>{exp.texto}</p>
                  <a className="btn" href={wa(`Olá, Sol Poente Turismo! Tenho interesse em: ${exp.titulo}. Pode me passar valores e horários?`)} target="_blank" rel="noreferrer">
                    Consultar pelo WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="secao galeria-secao">
          <div className="secao-cabeca">
            <span>02</span>
            <h2>A paisagem</h2>
            <p>Toque numa foto para ampliar.</p>
          </div>
          <div className="galeria">
            {galeria.map((g, i) => (
              <button key={g.src + i} onClick={() => setFoto(i)} aria-label={`Ampliar: ${g.alt}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section id="contato" className="secao contato">
          <div className="secao-cabeca">
            <span>03</span>
            <h2>Monte seu passeio</h2>
            <p>Preencha e caia direto no WhatsApp da Sol Poente. Sem compromisso.</p>
          </div>
          <div className="contato-grade">
            <form onSubmit={enviar}>
              <label>Seu nome<input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como te chamamos?" /></label>
              <label>Interesse
                <select value={interesse} onChange={(e) => setInteresse(e.target.value)}>
                  <option>Dunas e lagoas</option>
                  <option>Rio Preguiças</option>
                  <option>Pôr do sol nas dunas</option>
                  <option>Quero uma sugestão de roteiro</option>
                </select>
              </label>
              <div className="form-linha">
                <label>Data<input type="date" value={data} onChange={(e) => setData(e.target.value)} /></label>
                <label>Pessoas<input type="number" min="1" max="50" value={pessoas} onChange={(e) => setPessoas(e.target.value)} /></label>
              </div>
              <button className="btn btn-grande" type="submit">Enviar pelo WhatsApp</button>
            </form>
            <aside>
              <h3>Onde estamos</h3>
              <p>{empresa.endereco}</p>
              <p>Área urbana de Barreirinhas, acesso fácil de carro.</p>
              <h3>Fale com a gente</h3>
              <p><a href={wa('Olá, Sol Poente Turismo!')} target="_blank" rel="noreferrer">WhatsApp {empresa.whatsappDisplay}</a></p>
              <p><a href={empresa.instagram} target="_blank" rel="noreferrer">Instagram {empresa.instagramHandle}</a></p>
              <p className="nota">Valores, horários de saída e roteiros são confirmados na conversa — cada grupo tem seu ritmo.</p>
            </aside>
          </div>
        </section>
      </main>

      <footer>
        <img src="/images/logo-sol-poente.webp" alt="" width="56" height="56" />
        <p><strong>Sol Poente Turismo</strong> · {empresa.cidade}</p>
        <p>{empresa.endereco} · {empresa.whatsappDisplay}</p>
      </footer>

      <a className="wa-flutuante" href={wa('Olá, Sol Poente Turismo! Quero conhecer os Lençóis Maranhenses.')} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <WhatsIcon />
      </a>

      {foto !== null && (
        <Lightbox imagens={galeria} indice={foto} onFechar={() => setFoto(null)} onNavegar={setFoto} />
      )}
    </>
  );
}
