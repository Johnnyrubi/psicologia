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
