export const featuredProjects = [
  {
    id: 'yara',
    name: 'Yara / NoteAlerta',
    tagline: {
      pt: 'API de notificações de saúde pública, em produção',
      en: 'Public-health notification API, in production',
    },
    badge: { pt: 'Em produção', en: 'In production' },
    problem: {
      pt: 'Notificações registradas por agentes comunitários de saúde (ACS) e de combate às endemias (ACE) precisam ser organizadas por município e região e acompanhadas até a verificação.',
      en: 'Notifications logged by community health and endemic-control agents need to be organized by city and region and tracked until they are verified.',
    },
    solution: {
      pt: 'API REST em FastAPI com autenticação JWT para cinco perfis de usuário, fluxo de status, transcrição de áudio com Whisper (Groq), geocodificação e relatórios em PDF.',
      en: 'A FastAPI REST API with JWT auth for five user roles, a status workflow, Whisper (Groq) audio transcription, geocoding and PDF reports.',
    },
    result: {
      pt: 'Backend publicado no Render com deploy a partir da main, banco de produção migrado para o Supabase e migrações versionadas com Alembic.',
      en: 'Backend deployed on Render from the main branch, production database migrated to Supabase and migrations versioned with Alembic.',
    },
    role: {
      pt: 'Backend, em projeto em equipe (frontend de Guilherme Gaspar).',
      en: 'Backend, in a team project (frontend by Guilherme Gaspar).',
    },
    flow: [
      { pt: 'Agente de saúde', en: 'Health agent' },
      'FastAPI + JWT',
      'Whisper (Groq)',
      'PostgreSQL',
      { pt: 'Relatório PDF', en: 'PDF report' },
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'Supabase', 'Docker', 'Render'],
    links: [
      { type: 'code', url: 'https://github.com/LussanPH/NoteAlerta' },
      { type: 'demo', url: 'https://yara-project-front.vercel.app/' },
    ],
  },
  {
    id: 'mindclass',
    name: 'Mindclass',
    tagline: {
      pt: 'Do áudio ao resumo, mapa mental e quiz',
      en: 'From audio to summary, mind map and quiz',
    },
    badge: { pt: 'Full stack · GESAD', en: 'Full stack · GESAD' },
    problem: {
      pt: 'Transformar uma gravação longa em material de estudo dá trabalho quando é feito à mão.',
      en: 'Turning a long recording into study material is slow when done by hand.',
    },
    solution: {
      pt: 'O usuário envia um áudio; o backend em FastAPI transcreve com Whisper e usa LLMs via LangChain para gerar resumo, mapa mental (ReactFlow) e questionário de múltipla escolha.',
      en: 'The user uploads audio; a FastAPI backend transcribes it with Whisper and uses LLMs through LangChain to produce a summary, a mind map (ReactFlow) and a multiple-choice quiz.',
    },
    result: {
      pt: 'Aplicativo completo em React, empacotado para Android com Capacitor.',
      en: 'A complete React app, packaged for Android with Capacitor.',
    },
    role: {
      pt: 'Desenvolvimento full stack no GESAD.',
      en: 'Full stack development at GESAD.',
    },
    flow: [
      { pt: 'Áudio', en: 'Audio' },
      'Whisper',
      'LangChain + LLM',
      { pt: 'Resumo · Mapa · Quiz', en: 'Summary · Map · Quiz' },
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Whisper', 'React', 'ReactFlow', 'Capacitor'],
    links: [{ type: 'code', url: 'https://github.com/gesad-science/cmc-pipeline-transcrip' }],
  },
  {
    id: 'nfs',
    name: { pt: 'Extração de produtos em notas fiscais', en: 'Product extraction from invoices' },
    tagline: {
      pt: 'LLM com saída validada para itens abreviados',
      en: 'Schema-validated LLM output for abbreviated items',
    },
    badge: { pt: 'IA aplicada', en: 'Applied AI' },
    problem: {
      pt: 'Os itens de notas fiscais brasileiras vêm abreviados, o que dificulta identificar o produto, a marca e a categoria.',
      en: 'Items on Brazilian invoices are abbreviated, which makes it hard to identify the product, brand and category.',
    },
    solution: {
      pt: 'LangChain com saída estruturada em Pydantic extrai nome e marca em lotes. O serviço confere cada item, tenta de novo os omitidos e marca o que restar para revisão manual. Um Qwen3-0.6B ajustado (fine-tuning), servido pelo Ollama, classifica em 16 grupos de alimentos.',
      en: 'LangChain with Pydantic structured output extracts names and brands in batches. The service checks every item, retries omitted ones and flags the rest for manual review. A fine-tuned Qwen3-0.6B served by Ollama classifies them into 16 food groups.',
    },
    result: {
      pt: 'Saída em JSON validada por schema; só a descrição dos itens vai para a LLM, e os valores ficam no backend.',
      en: 'Schema-validated JSON output; only item descriptions are sent to the LLM, while prices stay in the backend.',
    },
    role: {
      pt: 'Backend, em projeto em equipe.',
      en: 'Backend, in a team project.',
    },
    flow: [
      { pt: 'Nota fiscal', en: 'Invoice' },
      'LangChain',
      'Pydantic',
      'Ollama (Qwen3)',
      { pt: 'Produto categorizado', en: 'Categorized product' },
    ],
    stack: ['Python', 'Django REST', 'LangChain', 'Pydantic', 'Gemini', 'Ollama', 'PostgreSQL', 'Docker'],
    links: [{ type: 'code', url: 'https://github.com/LussanPH/GestorIA-API' }],
  },
]

export const moreProjects = [
  {
    id: 'geo',
    name: { pt: 'Geoprocessamento de Fortaleza', en: 'Fortaleza geoprocessing' },
    description: {
      pt: 'Análise espacial que cruza denúncias e vistorias (dados fictícios) para achar áreas com descarte irregular recorrente, com mapas no QGIS e na web.',
      en: 'Spatial analysis crossing complaints and inspections (synthetic data) to find areas with recurring illegal dumping, with QGIS and web maps.',
    },
    stack: ['PostGIS', 'Python', 'QGIS', 'Folium'],
    url: 'https://github.com/LussanPH/Geoprocessing_Fortaleza_Quarters',
  },
  {
    id: 'terraria',
    name: 'Terraria guide chatbot',
    description: {
      pt: 'Chatbot com RAG que responde a partir de guias do jogo, com busca vetorial e histórico da conversa.',
      en: 'RAG chatbot that answers from game guides, with vector search and conversation history.',
    },
    stack: ['Python', 'RAG', 'ChromaDB'],
    url: 'https://github.com/LussanPH/Terraria_guide_chatbot',
  },
  {
    id: 'tumor',
    name: { pt: 'Classificação de tumores cerebrais', en: 'Brain tumor classification' },
    description: {
      pt: 'Trabalho em equipe que compara pré-processamentos de ressonância magnética na classificação com uma CNN.',
      en: 'Team project comparing MRI pre-processing pipelines for CNN-based classification.',
    },
    stack: ['TensorFlow', 'OpenCV', 'scikit-learn'],
    url: 'https://github.com/Ap0loVictor/image-processing-project-brain-tumor-classification',
  },
]
