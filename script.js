// Preencha os dados da Júlia aqui. O que ficar vazio continua entre colchetes no site.
const DADOS = {
  crp: '',        // ex.: 'CRP 00/00000'
  whatsapp: '553399372307',   // só números, com 55 e DDD. ex.: '5500900000000'
  email: '',
  instagram: 'psi.juliabragancaa',  // sem o @
  local: '',      // ex.: 'Online e presencial, bairro, cidade'
};

const MENSAGEM = 'Olá, eu gostaria de agendar uma consulta';

const whatsapp = DADOS.whatsapp.replace(/\D/g, '');
const linkWhatsapp = whatsapp && `https://wa.me/${whatsapp}?text=${encodeURIComponent(MENSAGEM)}`;

function telefone(n) {
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${n}`;
}

const campos = {
  crp: DADOS.crp && { texto: DADOS.crp },
  whatsapp: whatsapp && { texto: telefone(whatsapp), href: linkWhatsapp },
  email: DADOS.email && { texto: DADOS.email, href: `mailto:${DADOS.email}` },
  instagram: DADOS.instagram && { texto: `@${DADOS.instagram}`, href: `https://instagram.com/${DADOS.instagram}` },
  local: DADOS.local && { texto: DADOS.local },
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
