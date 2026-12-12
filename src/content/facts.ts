// Experience and skills reflect the supplied CV. Certifications reflect the LinkedIn profile.

export type FigureId = '01' | '02' | '03' | '04' | '06' | '07';
export type ChapterId = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII' | 'VIII';
export type Month = `${number}-${string}`; // 'YYYY-MM'

export const person = {
  name: 'Firat Adem Bilge',
  short: 'Adem Bilge',
  role: 'AI Engineer',
  tagline:
    'I build intelligent applications by combining machine learning and AI agents with experience in software engineering.',
  based: 'Milan, Italy',
  pitch: 'I build AI agents and the distributed ML systems behind them.',
  focus: 'AI engineering, intelligent systems & applied ML',
  statement: 'Complex systems. Clear thinking.',
  interest: 'I’m interested in the whole application, from how a model learns to how the software runs.',
};

export const about = [
  'I’m Adem, an AI engineer in Milan, studying Computer Science at Politecnico di Milano. I like building software that can answer questions, use tools, and do something useful with the result. Getting all three to happen reliably keeps me occupied.',
  'My work has taken me from spotting unusual network traffic at ULAK to fingerprint models and large-scale video analytics at HAVELSAN. More recently, I built a Telegram support agent at Nomadigy that could retrieve session information and handle booking tasks. Somewhere along that route, 600 TB started sounding like a reasonable amount of data.',
  'These days, I’m most interested in AI agents and the software around them. I enjoy following a problem from the model through the API to the deployment, including the bits that stubbornly refuse to behave. My computer vision research also led to Tinysign, published in 2024.',
];

export type Role = {
  id: string;
  company: string;
  title: string;
  start: Month;
  end: Month;
  type: string;
  context: string;
  location: string;
  url: string;
  lede: string;
  summary: string[];
  contributions: string[];
  stack: string[];
  figure: FigureId;
};

export const roles: Role[] = [
  {
    id: 'entervia',
    company: 'Nomadigy',
    title: 'AI Engineer',
    start: '2025-12',
    end: '2026-08',
    type: 'Full-time',
    context: 'Paid live-session platform',
    location: 'Remote (US)',
    url: 'https://www.entervia.com.tr/',
    lede: 'A Telegram support agent that answered questions, checked bookings and payments, and sent invitations.',
    summary: [
      '“Did my payment go through?” is a short question with a lot behind it. At Nomadigy, a paid live-session platform, the Telegram agent had to find the right session or FAQ, then check the payment before it could answer. I built that path with LangChain, FastAPI and the OpenAI API. Hybrid pgvector and full-text search found likely matches, reranking put the best ones first, and FastAPI tools handled booking checks, payment verification, and secure invitations.',
      'I used LangSmith and pytest to check tool calls and failure handling across 87 cases. If a case went wrong, I could see where the agent had lost the thread. The suite reached a 94% pass rate, and retrieval reached 96% Recall@5.',
      'I shipped the agent on AWS ECS and RDS through Jenkins CI/CD, with the pytest evals gating each release and LangSmith tracing on in production. The service kept 99.9% uptime, and the agent resolved half of the 1K+ support queries that came in each month.',
    ],
    contributions: [
      "Built a LangChain and FastAPI Telegram agent with the OpenAI API that resolved 50% of 1K+ monthly support queries.",
      "Built hybrid pgvector and full-text retrieval with reranking over sessions and FAQs, reaching 96% Recall@5.",
      "Integrated FastAPI tools for booking checks, payment verification, and secure invitations.",
      "Tested tool calls and failure handling on 87 cases with LangSmith and pytest, achieving a 94% pass rate.",
      "Shipped on AWS ECS and RDS via Jenkins CI/CD, with pytest evals gating each release, keeping 99.9% uptime.",
    ],
    stack: ['Python', 'LangChain', 'OpenAI API', 'pgvector', 'FastAPI', 'AWS ECS', 'AWS RDS', 'RAG', 'PostgreSQL', 'LangSmith', 'pytest', 'Jenkins', 'CI/CD'],
    figure: '06',
  },
  {
    id: 'havelsan-swe',
    company: 'HAVELSAN',
    title: 'Software Engineer',
    start: '2023-07',
    end: '2025-03',
    type: 'Full-time',
    context: 'Defense & IT — EyeMiner video analytics platform',
    location: 'Ankara, Turkey',
    url: 'https://www.havelsan.com/en/products/eyeminer-video-analytic-system-iot',
    lede: 'The distributed backend of a video analytics platform, from processing and queues to deployment and monitoring.',
    summary: [
      'At HAVELSAN, I worked on EyeMiner, where the video archive ran to more than 600 TB. I split the analytics workload across 400+ Dask workers on Linux so it could run in parallel. The Docker services went out as Helm charts to a Kubernetes cluster of more than 300 nodes, and processing time dropped by 25%.',
      'A request could pass through a partitioned Kafka topic and one of five Python gRPC services, with its metadata in PostgreSQL. Partitioning the topics for parallel processing raised throughput by 20%. At 200K+ requests a day, figuring out where a job had stalled was part of keeping the system running. I used Prometheus and Grafana to see how the system was behaving, and Elasticsearch and diagnostic tools to look into individual problems.',
      'A cluster dashboard could tell me that work was slowing down. To see what was happening to one job, I had to follow it from the queue to the service handling it and check what the system had recorded along the way. That was the part of the work where the monitoring tools earned their place.',
    ],
    contributions: [
      "Built a Dask platform on Linux that processed 600+ TB of video data across 400+ workers.",
      "Packaged Docker services with Helm and deployed them to a 300+ node Kubernetes cluster, reducing processing time by 25%.",
      "Developed five Python gRPC microservices with PostgreSQL metadata storage, handling 200K+ requests a day.",
      "Designed partitioned Kafka topics for parallel video processing, increasing throughput by 20%.",
      "Deployed Prometheus, Grafana, and Elasticsearch on cluster nodes to diagnose stalled jobs across services.",
    ],
    stack: ['Python', 'Dask', 'Kubernetes', 'Apache Kafka', 'gRPC', 'Docker', 'Linux', 'Helm', 'PostgreSQL', 'Prometheus', 'Grafana', 'Elasticsearch'],
    figure: '04',
  },
  {
    id: 'havelsan-mle',
    company: 'HAVELSAN',
    title: 'Machine Learning Engineer',
    start: '2022-06',
    end: '2023-06',
    type: 'Full-time',
    context: 'AFIS fingerprint recognition system',
    location: 'Ankara, Turkey',
    url: 'https://www.havelsan.com/en/solutions/security-systems/ministry-interior-fingerprint-recognition-system-afis',
    lede: 'Teaching a model to find where a fingerprint ends, even on a faint latent print.',
    summary: [
      'On a clean fingerprint, the ridges are easy to pick out. On a faint latent print, even deciding where the fingerprint ends can be hard. I worked with more than 10,000 clean and latent prints at HAVELSAN, using OpenCV morphology to isolate the fingerprint regions and setting aside difficult examples to include in training.',
      'I compared five PyTorch segmentation architectures on how closely their masks matched the reference masks. U-Net came out ahead at 82% IoU. That gave me a model to work with. Fine-tuning it with a ResNet-34 encoder, Dice-BCE loss, and elastic and noise augmentation brought the score to 86%, at under 20 ms per image, and cut missed ridge regions on latent prints by 12%.',
      'An individual mask makes that score easier to picture. On a faint print, a mask that stops too early can leave out ridges, while one that reaches too far can pick up marks from the surrounding surface. Both errors count against IoU, which gives the comparison a concrete meaning.',
    ],
    contributions: [
      "Built a PyTorch segmentation model on 10,000+ clean and latent fingerprints, reaching 86% IoU.",
      "Compared five architectures and selected U-Net after it reached 82% IoU.",
      "Combined OpenCV morphology with hard-sample curation, reducing missed ridge regions in latent prints by 12%.",
      "Fine-tuned U-Net with a ResNet-34 encoder, Dice-BCE loss, and elastic and noise augmentation, improving IoU from 82% to 86% with under 20 ms/image inference.",
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'U-Net', 'ResNet-34', 'Dice-BCE loss', 'Data augmentation'],
    figure: '01',
  },
  {
    id: 'ulak',
    company: 'ULAK Haberlesme',
    title: 'Machine Learning Engineer',
    start: '2020-06',
    end: '2020-10',
    type: 'Internship',
    context: 'National telecom infrastructure company',
    location: 'Istanbul, Turkey',
    url: 'https://www.ulakhaberlesme.com.tr/en/urun/sd-wan-en/',
    lede: 'A PyTorch autoencoder for detecting unusual traffic in an SD-WAN monitoring system.',
    summary: [
      'An unusually long connection can be ordinary traffic. During my ULAK internship, I worked with SD-WAN logs to give the monitoring system more context. I built Pandas pipelines to clean the logs and describe each connection by its packet count, byte rate, and duration. Those features became the inputs to a PyTorch autoencoder for detecting unusual traffic.',
      'Precision, recall, and F1 gave me a view of how the model performed across the data. I also went back to individual flows it had flagged by mistake. Looking at those false positives alongside the input features helped me understand where the detector needed work.',
    ],
    contributions: [
      'Built a PyTorch autoencoder to detect unusual network traffic in an SD-WAN monitoring system.',
      'Built Pandas pipelines to clean logs and extract packet counts, byte rates, and flow durations for training.',
      'Evaluated the autoencoder with precision, recall, and F1, then analyzed false positives to improve detection.',
    ],
    stack: ['Python', 'PyTorch', 'Autoencoder', 'Pandas', 'Feature engineering'],
    figure: '03',
  },
];

export const experienceIntro =
  '3+ years of engineering experience across AI agents, distributed systems, computer vision, and backend development.';

export type Project = {
  id: string;
  name: string;
  line: string;
  description: string;
  overview?: string;
  sections: { title: string; body: string[] }[];
  stack: string[];
  links: { label: string; href: string }[];
  shot: { src: string; alt: string; width: number; height: number };
};

export const projectsIntro =
  'Two projects in cited answers about Italian bureaucracy and searchable personal documents.';

export const projects: Project[] = [
  {
    id: 'practicamia',
    name: 'PracticaMIA',
    line: 'Italian bureaucracy, answered from official sources.',
    description:
      'Ask about Italian bureaucracy in English or Italian and get an answer grounded in official pages, with a citation card for every source used. It covers 13 topics, from residence permits and citizenship to tax, health care and work, drawing on 35 official sources.',
    overview: 'The answer comes from text crawled from official sites, not from the model’s memory. When the search finds nothing, the app says so and points to the responsible official portal.',
    sections: [
      {
        title: 'Agent workflow',
        body: [
          'A LangChain agent served by FastAPI checks the language, routes the question to a topic and retrieves up to four passages. It handles multi-turn conversations and can refine the search once, with at most two model calls per question. Answers stream to a React interface over server-sent events.',
        ],
      },
      {
        title: 'Hybrid retrieval',
        body: [
          'Vector similarity through a pgvector HNSW index and Italian full-text search are merged with reciprocal rank fusion, reaching 98% top-3 recall. Embeddings come from bge-m3 on Cloudflare Workers AI.',
        ],
      },
      {
        title: 'Citations you can check',
        body: [
          'Citations are validated against the passages that were actually retrieved, and URLs written by the model are stripped. A weekly GitHub Actions job recrawls the core sources.',
        ],
      },
      {
        title: 'Security & delivery',
        body: [
          'Supabase Auth and row level security protect accounts, with atomic daily quotas, rate limits and prompt injection tests. One Docker image ships the interface and the API, and CI runs tests, CodeQL and Trivy scans.',
        ],
      },
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'Supabase', 'React', 'Groq', 'RAG', 'TypeScript', 'Docker'],
    links: [
      { label: 'Repository', href: 'https://github.com/adembilge/PracticaMIA' },
      { label: 'Visit PracticaMIA', href: 'https://practicamia.it' },
    ],
    shot: { src: 'shots/practicamia.jpg', alt: 'PracticaMIA answering how to get SPID, with cited official sources', width: 1600, height: 2125 },
  },
  {
    id: 'cognify',
    name: 'Cognify',
    line: 'Personal knowledge, made searchable.',
    description:
      'A second brain that reads your documents. An asynchronous pipeline extracts, summarizes, classifies, and embeds files, with semantic search and cited answers across your vault.',
    overview: 'A scan, a photo, and a plain-text note can all end up in the same vault. Cognify extracts the text and indexes it by meaning, so you can find a passage even when you remember the idea but have forgotten the exact wording. If you ask a question, the answer cites the passages it draws from so you can go back to the source.',
    sections: [
      {
        title: 'Document intelligence',
        body: [
          'Cognify is a full-stack personal knowledge management system — a second brain that reads your documents. Scanned PDFs, images, and plain-text files enter an asynchronous Celery worker pipeline.',
          'OpenCV preprocessing and Tesseract OCR extract text. DistilBART summarizes it, a zero-shot MNLI classifier tags topics, and Sentence-BERT creates semantic embeddings for search and analysis.',
        ],
      },
      {
        title: 'A workspace for knowledge',
        body: [
          'The Next.js 16 dashboard brings together a knowledge vault, Recharts analytics, and browser-native PDF tools to split, merge, and reorder documents.',
          'Document versioning preserves parent-child lineage. Sensitive mode, soft-delete recovery, collections, annotations, bookmarks, and notes keep documents and quotations organized.',
        ],
      },
      {
        title: 'Retrieval & answers',
        body: [
          'Cosine similarity search finds meaning across documents rather than relying only on keyword matches. In the global RAG chat, RoBERTa extracts answers from the most relevant chunks in the vault and cites their sources.',
        ],
      },
      {
        title: 'Access & operations',
        body: [
          'The Django REST backend enforces JWT authentication, user-scoped data isolation on every query, and audit logging for every action.',
          '35 automated tests, Docker Compose orchestration, and Prometheus worker-latency metrics support the implementation. MIT licensed.',
        ],
      },
    ],
    stack: ['Python', 'Django', 'Next.js', 'Celery', 'Transformers', 'Sentence-BERT', 'Docker', 'Prometheus'],
    links: [{ label: 'Repository', href: 'https://github.com/adembilge/Cognify' }],
    shot: { src: 'shots/cognify.png', alt: 'The Cognify knowledge vault dashboard', width: 1908, height: 908 },
  },
];

export const researchIntro = 'Computer vision and the reliability of AI-led scientific analysis.';

export const tinysign = {
  id: 'tinysign',
  name: 'Tinysign',
  title: 'Sign Language Recognition in Low-Resolution Settings',
  kicker: 'Low-resolution sign language recognition',
  role: 'Co-author',
  blurb:
    'Co-author of research on recognizing sign language when video quality and bandwidth are limited. Published in Signal, Image and Video Processing, Springer Nature.',
  venue: 'Signal, Image and Video Processing',
  publisher: 'Springer Nature',
  citation: 'SIViP 18, 6881–6890',
  date: 'June 2024',
  place: 'London, United Kingdom',
  doi: '10.1007/s11760-024-03358-z',
  abstract:
    'In Tinysign, we studied sign language recognition in low-resolution video, including privacy-sensitive settings such as healthcare. We introduced the first benchmark for this setting and developed a pose-conditioned super-resolution module and I3D classifier. The system reached 47.5% test accuracy against a 25.5% baseline. I co-authored the paper, published in Signal, Image and Video Processing in 2024.',
  highlights: [
    'Introduced the first benchmark for low-resolution sign language recognition.',
    'Addressed recognition in privacy-sensitive and low-bandwidth video scenarios.',
    'Developed a pose-conditioned super-resolution module and I3D classifier for low-resolution sign language recognition.',
    'Reached 47.5% test accuracy against a 25.5% baseline.',
  ],
  accuracy: 47.5,
  baseline: 25.5,
  links: [
    { label: 'DOI', href: 'https://doi.org/10.1007/s11760-024-03358-z' },
    { label: 'Springer', href: 'https://link.springer.com/article/10.1007/s11760-024-03358-z' },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=qxDWiIQAAAAJ&citation_for_view=qxDWiIQAAAAJ:u5HHmVD_uO8C',
    },
  ],
  figure: '02' as FigureId,
};

export const sycoscience = {
  id: 'sycoscience',
  name: 'Sycoscience',
  title: 'Testing Hypothesis-Driven Bias in Agentic Data Science',
  status: 'Master’s thesis · In progress',
  expected: 'April 2027',
  body: [
    'My current Master’s thesis at Politecnico di Milano investigates whether a user’s preferred hypothesis can influence a data-science agent’s statistical choices and conclusions, even when the dataset stays the same.',
    'I’m developing a reproducible evaluation framework with controlled synthetic datasets, neutral and opposing prompts, and logged Python workflows. The aim is to distinguish valid differences in analysis from unsupported conclusions, selective data use, or methods chosen to support a desired answer.',
  ],
  figure: '07' as FigureId,
};

export type School = {
  id: string;
  name: string;
  degree: string;
  detail?: string;
  start: Month;
  end: Month;
  city: string;
  url: string;
  body: string[];
  coursework: string[];
};

export const educationIntro =
  'A foundation in computer science. A continuing interest in how research becomes useful software.';

export const education: School[] = [
  {
    id: 'polimi',
    name: 'Politecnico di Milano',
    degree: 'Master of Science — Computer Science and Engineering',
    start: '2025-04',
    end: '2027-04',
    city: 'Milan, Italy',
    url: 'https://www.polimi.it/en/',
    body: [
      'My Master’s at Politecnico di Milano brings together advanced AI techniques and the engineering behind applications that use them. I’m particularly interested in language models that can retrieve information and act through software tools.',
      'Computing Platforms for AI and Software Engineering 2 connect that work to questions I’ve run into on the job, from where a workload runs to how a service is built and maintained.',
      'My thesis, Sycoscience, asks whether a user’s preferred hypothesis can sway the statistical choices and conclusions of a data-science agent when the data stays the same. I’m building a reproducible evaluation framework to test it, and I expect to finish in April 2027.',
    ],
    coursework: [
      'Advanced AI Techniques',
      'Computing Platforms for AI',
      'Engineering AI-Enabled Software Systems',
      'Software Engineering 2',
      'From LLMs to Agentic AI',
    ],
  },
  {
    id: 'hacettepe',
    name: 'Hacettepe University',
    degree: 'Bachelor of Science — Computer Engineering',
    detail: 'GPA 3.33/4 · Honor Student',
    start: '2017-10',
    end: '2022-05',
    city: 'Ankara, Turkey',
    url: 'https://www.hacettepe.edu.tr/english',
    body: [
      'I studied Computer Engineering at Hacettepe University, graduating with a GPA of 3.33/4 as an Honor Student. Algorithms, data structures, databases, and software engineering formed the foundation of my degree. As I progressed, I became more interested in machine learning and computer vision, and took courses in those areas alongside deep learning.',
      'My thesis was in computer vision and later became Tinysign, a paper I co-authored that was published in 2024. Working on it gave me experience with developing an idea, testing it, and explaining the results in a research paper. That combination of programming, experimentation, and evaluation still shapes how I approach machine learning work.',
    ],
    coursework: ['Algorithms and Data Structures', 'Software Engineering', 'Databases', 'Deep Learning', 'Machine Learning', 'Computer Vision'],
  },
  {
    id: 'czestochowa',
    name: 'Częstochowa University of Technology',
    degree: 'Erasmus+ Exchange Program',
    detail: 'International exchange semester',
    start: '2019-09',
    end: '2020-02',
    city: 'Częstochowa, Poland',
    url: 'https://www.pcz.pl/en/',
    body: [
      'I spent an Erasmus+ semester at Czestochowa University of Technology in Poland, studying applications of AI, machine learning, and computer vision. I wanted to explore these subjects in a different academic environment. Working in international project teams also gave me practice in explaining technical ideas across different languages and working styles, and helped me become more comfortable studying and collaborating abroad.',
    ],
    coursework: ['Applications of Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
  },
];

/** Where each course visibly shows up later. Refs are figure ids or project ids. */
export const courseLinks: Record<string, string[]> = {
  'Advanced AI Techniques': ['07'],
  'Computing Platforms for AI': ['04'],
  'Engineering AI-Enabled Software Systems': ['06', 'cognify'],
  'Software Engineering 2': ['cognify', '06'],
  'From LLMs to Agentic AI': ['06', '07'],
  'Algorithms and Data Structures': ['03'],
  'Software Engineering': ['cognify'],
  Databases: ['cognify', '06'],
  'Deep Learning': ['01', '02'],
  'Machine Learning': ['03', '01'],
  'Computer Vision': ['02', '01'],
  'Applications of Artificial Intelligence': ['03'],
};

/** Route stops in time order (real coordinates). */
export const route = [
  { city: 'Ankara', year: 2017, what: 'Hacettepe University, BSc', lat: 39.9334, lon: 32.8597 },
  { city: 'Częstochowa', year: 2019, what: 'Erasmus+ semester', lat: 50.8118, lon: 19.1203 },
  { city: 'Istanbul', year: 2020, what: 'ULAK internship', lat: 41.0082, lon: 28.9784 },
  { city: 'Ankara', year: 2022, what: 'HAVELSAN', lat: 39.9334, lon: 32.8597 },
  { city: 'Milan', year: 2025, what: 'Politecnico di Milano, then Nomadigy', lat: 45.4642, lon: 9.19 },
];

export const competencies = [
  {
    id: 'ai',
    name: 'Agentic AI',
    body: 'I build agents that retrieve information, call backend tools, and answer support questions. I evaluate retrieval, tool calls, and failure handling.',
    tools: ['LLMs', 'RAG', 'Tool Calling', 'LangChain', 'LangSmith', 'LLM Evaluation', 'MCP', 'pgvector', 'OpenAI API'],
  },
  {
    id: 'ml',
    name: 'Machine Learning & Data Engineering',
    body: 'I train computer vision models and build data pipelines for workloads ranging from fingerprint segmentation to large-scale video analytics.',
    tools: ['PyTorch', 'OpenCV', 'Pandas', 'Dask'],
  },
  {
    id: 'swe',
    name: 'Backend & Databases',
    body: 'I build Python APIs and gRPC microservices, connect them through Kafka, store application data in PostgreSQL and pgvector, and use Elasticsearch for diagnostics.',
    tools: ['Python', 'FastAPI', 'gRPC', 'Microservices', 'PostgreSQL', 'pgvector', 'Apache Kafka', 'Elasticsearch'],
  },
  {
    id: 'ops',
    name: 'Cloud & DevOps',
    body: 'I deploy services on AWS and Kubernetes, automate releases with CI/CD, and test behavior with pytest.',
    tools: ['AWS (S3, Lambda, ECS, RDS)', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Git', 'Linux', 'pytest'],
  },
];

export const competencyIntro =
  'I build and evaluate AI agents, develop backend services, and run machine learning workloads in production.';

export const skillGroups = competencies.map(({ name, tools }) => ({ name, items: tools }));

/**
 * Back-of-book index: term -> where the evidence is.
 * Refs are figure ids ('04'), entry ids ('cert-linux', 'cognify') or a competency id ('§ai') when the site lists the skill without a specific project.
 */
export const skillIndex: Record<string, string[]> = {
  'AI Agents': ['06', '07', 'practicamia'],
  'Apache Kafka': ['04'],
  AWS: ['§ops'],
  Autoencoder: ['03'],
  'AWS ECS': ['06'],
  'AWS Lambda': ['§ops'],
  'Amazon RDS': ['06'],
  'Amazon S3': ['§ops'],
  'CI/CD': ['06'],
  Celery: ['cognify'],
  Dask: ['04'],
  Django: ['cognify'],
  'Dice-BCE loss': ['01'],
  Docker: ['04', 'cognify', 'practicamia'],
  Elasticsearch: ['04'],
  FastAPI: ['06', 'practicamia'],
  Git: ['§ops'],
  Grafana: ['04'],
  gRPC: ['04'],
  Helm: ['04'],
  'Hybrid Search': ['06', 'practicamia'],
  I3D: ['02'],
  'Isolation Forest': ['03'],
  Jenkins: ['06'],
  Kubernetes: ['04'],
  JavaScript: ['oss-career-ops', 'oss-pstack-claude'],
  LangChain: ['06', 'practicamia'],
  LangSmith: ['06'],
  'LLM Evaluation': ['06'],
  Linux: ['04'],
  LLMs: ['06', '07'],
  MCP: ['cert-linux', 'oss-mcphub', 'oss-skillshield', 'oss-mcp-atlassian'],
  Microservices: ['04'],
  'Prompt Caching': ['oss-deer-flow'],
  'Next.js': ['cognify'],
  'OpenAI API': ['06'],
  OpenCV: ['01', 'cognify'],
  Pandas: ['03'],
  pgvector: ['06', 'practicamia'],
  PostgreSQL: ['06', '04', 'practicamia'],
  Prometheus: ['04', 'cognify'],
  pytest: ['06'],
  Python: ['06', '04', '01', '03', 'cognify', 'practicamia', 'oss-deer-flow', 'oss-shapash'],
  PyTorch: ['01', '02', '03'],
  RAG: ['06', 'cognify', 'practicamia'],
  Reranking: ['06'],
  React: ['practicamia'],
  'ResNet-34': ['01'],
  'REST APIs': ['06', 'cognify'],
  'Sentence-BERT': ['cognify'],
  SQL: ['06', '04'],
  'Super-resolution': ['02'],
  Supabase: ['practicamia'],
  'Tool Calling': ['06'],
  Transformers: ['cognify'],
  TypeScript: ['practicamia', 'oss-claude-mem', 'oss-invokeai', 'oss-mcphub'],
  'U-Net': ['01'],
};

export type Language = { name: string; level: string; weight: number; body: string[] };

export const languages: Language[] = [
  {
    name: 'Turkish',
    level: 'Native',
    weight: 1,
    body: [
      'Turkish is my native language and the one I grew up speaking. I use it naturally in everyday life, with family and friends, and in professional conversations.',
    ],
  },
  {
    name: 'English',
    level: 'C1 · Professional',
    weight: 0.8,
    body: [
      'English is a language I use comfortably for both my studies and professional work. I use it to read technical documentation and research papers, discuss engineering problems, and explain my ideas. I’m comfortable going into detail, asking questions, and working through a problem with other people in English.',
      'Studying and collaborating in international environments has made it a natural part of how I communicate. I can take part in technical meetings, write documentation, and talk about my work without needing to switch languages. I describe my level as C1, with the confidence to use English throughout a professional conversation.',
    ],
  },
  {
    name: 'Italian',
    level: 'B1 · Intermediate',
    weight: 0.5,
    body: [
      'I’m learning Italian while living in Milan, and I try to use it in everyday conversations. I can talk about familiar topics, explain what I need, and handle simple interactions in daily life. I’m still building my vocabulary and fluency, so regular practice matters to me.',
      'At B1, I can also manage simple business conversations when the topic is familiar and the discussion is straightforward. For a detailed technical discussion, I’m more confident in English. My aim is to become more comfortable using Italian in professional settings as I keep learning and speaking it day to day.',
    ],
  },
];

export const certificationsIntro =
  'Building my knowledge of AI, intelligent agents, and the tools to put them into practice.';

export const certifications: {
  id: string;
  issuer: string;
  title: string;
  body?: string;
  date: string;
  href: string;
  featured?: boolean;
}[] = [
  {
    id: 'cert-datacamp-ai-engineer',
    issuer: 'DataCamp',
    title: 'AI Engineer for Developers Associate',
    body: 'Putting language models to work in Python applications, from connecting a model to shaping its responses through prompt engineering.',
    date: 'November 2026',
    href: 'https://www.datacamp.com/certificate/AIEDA0015684168987',
    featured: true,
  },
  {
    id: 'cert-datacamp-eu-ai-act',
    issuer: 'DataCamp',
    title: 'EU AI Act Literacy',
    body: 'Understanding the risks behind AI systems and the responsibilities that come with using them under the EU AI Act.',
    date: 'November 2026',
    href: 'https://www.datacamp.com/skill-verification/EU0020332624740',
  },
  {
    id: 'cert-linux',
    issuer: 'The Linux Foundation',
    title: 'Secure AI/ML-Driven Software Development',
    body: 'Secure use of AI coding assistants, code review, and MCP server development.',
    date: 'October 2026',
    href: 'https://www.credly.com/badges/4634a117-e2d3-4133-8bfa-6886bfe5d98b/linked_in_profile',
  },
  {
    id: 'cert-databricks',
    issuer: 'Databricks',
    title: 'Building Agentic Applications on Databricks',
    body: 'Knowledge badge covering agent tools, multi-agent systems, and MLflow tracing.',
    date: 'October 2026',
    href: 'https://credentials.databricks.com/17d43d2c-8be1-4c74-a20a-dea404682ce5',
  },
];

export const contributionsIntro =
  'Fixes and features I’ve contributed to tools that other people build and use.';

/** Merged pull requests outside my own repositories, as of December 2026. */
export const contributionsTotal = {
  label: '28 pull requests merged across 24 projects',
  href: 'https://github.com/search?q=author%3Aadembilge+-user%3Aadembilge+-repo%3Aaydnalperen%2F412Mafia+is%3Apr+is%3Amerged+is%3Apublic&type=pullrequests',
};

export type Contribution = {
  id: string;
  repo: string;
  /** Stars as of December 2026. */
  stars: string;
  language: string;
  body: string;
  prs: { n: number; title: string; date: string }[];
};

/** By stars. */
export const contributions: Contribution[] = [
  { id: 'oss-claude-mem', repo: 'thedotmack/claude-mem', stars: '123k', language: 'TypeScript', body: 'Fixed skill selection on Windows, where a difference in path casing made configured opt-outs fail.', prs: [{ n: 6808, title: 'Compare real paths with on-disk casing on Windows', date: '2026-12-07' }] },
  { id: 'oss-career-ops', repo: 'career-ops-hq/career-ops', stars: '88k', language: 'JavaScript', body: 'Added a job scanner provider for Manatal career pages through their public API.', prs: [{ n: 8757, title: 'Add Manatal career page provider', date: '2026-12-08' }] },
  { id: 'oss-deer-flow', repo: 'bytedance/deer-flow', stars: '86k', language: 'Python', body: 'Routed the Anthropic model preset through ClaudeChatModel so prompt caching applies, cutting the cost of repeated prompts on every turn.', prs: [{ n: 8965, title: 'Route Anthropic preset through ClaudeChatModel so prompt caching applies', date: '2026-12-11' }] },
  { id: 'oss-invokeai', repo: 'invoke-ai/InvokeAI', stars: '29k', language: 'TypeScript', body: 'Made the canvas font family picker reachable by voice control by matching its accessible name to its visible label.', prs: [{ n: 10517, title: 'Name the text family picker after its row label', date: '2026-12-08' }] },
  { id: 'oss-mcp-atlassian', repo: 'sooperset/mcp-atlassian', stars: '6.2k', language: 'Python', body: 'Fixed Jira attachment downloads in the MCP server when a personal access token was redirected to a login page.', prs: [{ n: 1937, title: 'Download attachments when a PAT gets a login redirect', date: '2026-12-09' }] },
  { id: 'oss-pstack-claude', repo: 'michael-denyer/pstack-claude', stars: '5.5k', language: 'JavaScript', body: 'Stopped the PR watcher from reading a commit as clean while a job was still queued.', prs: [{ n: 660, title: 'Keep a head pending when a workflow’s first job is still queued', date: '2026-12-04' }, { n: 651, title: 'Say that backticked paths in the shipped NOTICE are repository paths', date: '2026-12-04' }] },
  { id: 'oss-shapash', repo: 'MAIF/shapash', stars: '3.3k', language: 'Python', body: 'Fixed distribution plots that crashed or flattened when a group held a single repeated value.', prs: [{ n: 848, title: 'Skip a density curve when a group has no variance', date: '2026-12-08' }] },
  { id: 'oss-mcphub', repo: 'samanhappy/mcphub', stars: '2.9k', language: 'TypeScript', body: 'Added Skill import from a zip archive, rejecting path traversal, symlinks and oversized files.', prs: [{ n: 1664, title: 'Import a Skill from a zip archive', date: '2026-12-08' }] },
  { id: 'oss-skillshield', repo: 'skillshield-hq/skillshield', stars: '378', language: 'Python', body: 'Extended MCP security scanning to server instructions, prompts and resources, not just tools.', prs: [{ n: 258, title: 'Scan server instructions, prompts and resources', date: '2026-12-05' }] },
];

export const contact = {
  source: 'https://github.com/adembilge/portfolio',
  heading: 'Let’s build what’s next.',
  lede: 'Have a role, a challenging problem, or an idea worth exploring? I’d like to hear about it.',
  emails: ['firatadem.bilge@gmail.com', 'firatadem.bilge@mail.polimi.it'],
  cv: `${import.meta.env.BASE_URL}firat-adem-bilge-cv.pdf`,
  links: [
    { label: 'GitHub', href: 'https://github.com/adembilge' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adembilge/' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=qxDWiIQAAAAJ&hl=en' },
  ],
};

export type FigureMeta = {
  id: FigureId;
  title: string;
  source: string;
  chapter: ChapterId;
  year: number;
  entry: string;
  signal: string;
};

/** The weak signal each figure is about. */
export const figures: FigureMeta[] = [
  { id: '01', title: 'Ridge', source: 'HAVELSAN · AFIS', chapter: 'II', year: 2022, entry: 'havelsan-mle', signal: 'a smudged fingerprint' },
  { id: '02', title: 'Sixteen pixels', source: 'Tinysign', chapter: 'V', year: 2024, entry: 'tinysign', signal: 'a sign in a 16-pixel video' },
  { id: '03', title: 'The odd packet', source: 'ULAK · SD-WAN', chapter: 'II', year: 2020, entry: 'ulak', signal: 'one packet that does not belong' },
  { id: '04', title: '600 TB', source: 'HAVELSAN · EyeMiner', chapter: 'II', year: 2023, entry: 'havelsan-swe', signal: 'a haystack of video' },
  { id: '06', title: 'You’re booked.', source: 'Nomadigy', chapter: 'II', year: 2025, entry: 'entervia', signal: 'a question that must end in a real booking' },
  { id: '07', title: 'The leading question', source: 'Sycoscience', chapter: 'V', year: 2026, entry: 'sycoscience', signal: 'a prompt that wants an answer' },
];

export const chapters: { id: ChapterId; subject: string; anchor: string }[] = [
  { id: 'I', subject: 'About', anchor: 'author' },
  { id: 'II', subject: 'Experience', anchor: 'field-work' },
  { id: 'III', subject: 'Projects', anchor: 'specimens' },
  { id: 'IV', subject: 'Open Source', anchor: 'open-source' },
  { id: 'V', subject: 'Research', anchor: 'publications' },
  { id: 'VI', subject: 'Education', anchor: 'schooling' },
  { id: 'VII', subject: 'Skills', anchor: 'skills' },
  { id: 'VIII', subject: 'Certifications', anchor: 'certifications' },
];

export const figureById = Object.fromEntries(figures.map((f) => [f.id, f])) as Record<FigureId, FigureMeta>;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtMonth(m: Month): string {
  const [y, mo] = m.split('-');
  return `${MONTHS[Number(mo) - 1]} ${y}`;
}
export function monthIndex(m: Month): number {
  const [y, mo] = m.split('-');
  return Number(y) * 12 + Number(mo) - 1;
}
