import { useEffect } from 'react';

interface Props {
  imagens: { src: string; alt: string }[];
  indice: number;
  onFechar: () => void;
  onNavegar: (i: number) => void;
}

export default function Lightbox({ imagens, indice, onFechar, onNavegar }: Props) {
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar();
      if (e.key === 'ArrowRight') onNavegar((indice + 1) % imagens.length);
      if (e.key === 'ArrowLeft') onNavegar((indice - 1 + imagens.length) % imagens.length);
    };
    document.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
    };
  }, [indice, imagens.length, onFechar, onNavegar]);

  const atual = imagens[indice];
  if (!atual) return null;
  return (
    <div className="lightbox" role="dialog" aria-label="Foto ampliada" onClick={onFechar}>
      <button className="lb-fechar" aria-label="Fechar" onClick={onFechar}>×</button>
      <button
        className="lb-seta lb-ant"
        aria-label="Foto anterior"
        onClick={(e) => { e.stopPropagation(); onNavegar((indice - 1 + imagens.length) % imagens.length); }}
      >‹</button>
      <img src={atual.src} alt={atual.alt} onClick={(e) => e.stopPropagation()} />
      <button
        className="lb-seta lb-prox"
        aria-label="Próxima foto"
        onClick={(e) => { e.stopPropagation(); onNavegar((indice + 1) % imagens.length); }}
      >›</button>
      <p className="lb-contador">{indice + 1} / {imagens.length}</p>
    </div>
  );
}
