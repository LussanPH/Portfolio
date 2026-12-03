// O e-mail pessoal fica de fora de propósito: ele só existe na variável
// de ambiente CONTACT_TO_EMAIL, usada pela função api/contact.py.
export const profile = {
  name: 'Pedro Luna',
  fullName: 'Pedro Henrique Luna Lessa',
  githubUser: 'LussanPH',
  avatar: 'https://avatars.githubusercontent.com/u/166248501?v=4&s=400',
  location: 'Fortaleza, CE',
  cv: '/cv-pedro-luna.pdf',
  links: {
    github: 'https://github.com/LussanPH',
    linkedin: 'https://www.linkedin.com/in/pedro-luna-7a43bb305/',
    // Preencha com o repositório deste site depois de criá-lo no GitHub.
    siteSource: '',
  },
  role: {
    pt: 'Desenvolvedor Full Stack Júnior · Python & React',
    en: 'Junior Full Stack Developer · Python & React',
  },
  headline: {
    pt: 'Construo APIs REST com FastAPI, integro LLMs a produtos reais e mantenho um backend em produção.',
    en: 'I build REST APIs with FastAPI, integrate LLMs into real products and keep a backend running in production.',
  },
  now: ['GESAD', 'Fortespay'],
  objective: {
    pt: 'Atuar como Desenvolvedor Full Stack Júnior (Python e React).',
    en: 'To work as a Junior Full Stack Developer (Python and React).',
  },
  about: {
    pt: [
      'Estudante do 7º semestre de Ciência da Computação na UECE, com experiência em backend com Python/FastAPI e frontend com React. Desenvolvo APIs REST, integrações com sistemas externos (CRM) e bancos de dados relacionais, e mantenho um backend em produção no Render com banco no Supabase.',
      'Na Fortespay, desenvolvi um software de limpeza de dados que ajudou a empresa a evitar a perda de clientes para concorrentes.',
    ],
    en: [
      '7th-semester Computer Science student at UECE (State University of Ceará), with experience in Python/FastAPI backends and React frontends. I develop REST APIs, integrations with external systems (CRM) and relational databases, and maintain a production backend on Render with its database on Supabase.',
      'At Fortespay, I built data-cleaning software that helped the company avoid losing clients to competitors.',
    ],
  },
  education: {
    degree: { pt: 'Bacharelado em Ciência da Computação', en: 'B.Sc. in Computer Science' },
    school: 'UECE — Universidade Estadual do Ceará',
    status: {
      pt: '7º semestre · conclusão prevista em 08/2027',
      en: '7th semester · expected graduation 08/2027',
    },
  },
  languages: [
    { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
    { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermediário', en: 'Intermediate' } },
  ],
}
