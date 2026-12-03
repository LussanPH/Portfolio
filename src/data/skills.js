// Rótulos e âncoras dos lugares onde cada tecnologia foi usada.
export const usedInRefs = {
  yara: { label: 'Yara', href: '#project-yara' },
  mindclass: { label: 'Mindclass', href: '#project-mindclass' },
  nfs: { label: { pt: 'NFs', en: 'Invoices' }, href: '#project-nfs' },
  geo: { label: { pt: 'Geo', en: 'Geo' }, href: '#project-geo' },
  gesad: { label: 'GESAD', href: '#exp-gesad' },
  fortespay: { label: 'Fortespay', href: '#exp-fortespay' },
  lagic: { label: 'LAGIC', href: '#exp-lagic' },
  laura: { label: 'LAURA', href: '#exp-laura' },
}

export const coreStack = ['Python', 'FastAPI', 'React']

export const skillGroups = [
  {
    id: 'backend',
    icon: 'server',
    title: 'Backend',
    items: [
      { name: 'Python', usedIn: ['yara', 'mindclass', 'nfs', 'fortespay'] },
      { name: 'FastAPI', usedIn: ['yara', 'mindclass'] },
      { name: { pt: 'APIs REST', en: 'REST APIs' }, usedIn: ['yara', 'mindclass', 'nfs'] },
      { name: 'SQLAlchemy', usedIn: ['yara', 'gesad'] },
      { name: 'Alembic', usedIn: ['yara'] },
    ],
  },
  {
    id: 'frontend',
    icon: 'layout',
    title: 'Frontend',
    items: [
      { name: 'React', usedIn: ['mindclass'] },
      { name: 'Capacitor', usedIn: ['mindclass'] },
      { name: 'ReactFlow', usedIn: ['mindclass'] },
      { name: 'JavaScript', usedIn: ['mindclass', 'lagic'] },
      { name: 'HTML', usedIn: ['lagic'] },
      { name: 'CSS', usedIn: ['lagic'] },
    ],
  },
  {
    id: 'database',
    icon: 'database',
    title: { pt: 'Banco de dados', en: 'Databases' },
    items: [
      { name: 'SQL', usedIn: ['yara', 'geo'] },
      { name: 'PostgreSQL', usedIn: ['yara', 'nfs', 'geo'] },
      { name: 'MySQL', usedIn: [] },
      { name: 'Supabase', usedIn: ['yara'] },
    ],
  },
  {
    id: 'ai',
    icon: 'ai',
    title: { pt: 'Dados e IA', en: 'Data & AI' },
    items: [
      { name: 'LangChain', usedIn: ['mindclass', 'nfs'] },
      { name: 'Ollama', usedIn: ['nfs', 'gesad'] },
      { name: 'Whisper', usedIn: ['mindclass', 'yara'] },
      { name: 'pandas', usedIn: ['fortespay'] },
      { name: 'Power BI (DAX)', usedIn: ['fortespay'] },
    ],
  },
  {
    id: 'tools',
    wide: true,
    icon: 'tools',
    title: { pt: 'Ferramentas e deploy', en: 'Tools & deployment' },
    items: [
      { name: 'Git / GitHub', usedIn: [] },
      { name: 'Docker', usedIn: ['yara', 'nfs'] },
      { name: 'Render', usedIn: ['yara'] },
    ],
  },
]
