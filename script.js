// Preencha os dados da Júlia aqui. O que ficar vazio continua entre colchetes no site.
const DADOS = {
  crp: '',        // ex.: 'CRP 00/00000'
  whatsapp: '553399372307',   // só números, com 55 e DDD. ex.: '5500900000000'
  instagram: 'psi.juliabragancaa',  // sem o @
};

const MENSAGEM = 'Olá, eu gostaria de agendar uma consulta';

const whatsapp = DADOS.whatsapp.replace(/\D/g, '');
const linkWhatsapp = whatsapp && `https://wa.me/${whatsapp}?text=${encodeURIComponent(MENSAGEM)}`;

const campos = {
  crp: DADOS.crp && { texto: DADOS.crp },
  instagram: DADOS.instagram && { texto: `@${DADOS.instagram}`, href: `https://instagram.com/${DADOS.instagram}` },
};

document.querySelectorAll('[data-campo]').forEach((el) => {
  const campo = campos[el.dataset.campo];
  if (!campo) return;
  if (!campo.href) { el.textContent = campo.texto; return; }
  const a = document.createElement('a');
  a.href = campo.href;
  a.textContent = campo.texto;
  el.replaceChildren(a);
});

if (linkWhatsapp) {
  document.querySelectorAll('[data-agendar], [data-whatsapp]').forEach((a) => {
    a.href = linkWhatsapp;
    a.hidden = false;
  });
}

// Carrossel de exemplos
const carrossel = document.querySelector('.carrossel');
if (carrossel) {
  const setas = document.querySelectorAll('[data-passo]');
  const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const atualizar = () => {
    const fim = carrossel.scrollWidth - carrossel.clientWidth;
    setas[0].disabled = carrossel.scrollLeft < 8;
    setas[1].disabled = carrossel.scrollLeft > fim - 8;
  };
  setas.forEach((seta) => seta.addEventListener('click', () => {
    const largura = carrossel.children[1].offsetLeft - carrossel.children[0].offsetLeft;
    carrossel.scrollBy({ left: largura * Number(seta.dataset.passo), behavior: suave ? 'smooth' : 'auto' });
  }));
  carrossel.addEventListener('scroll', atualizar, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
}
