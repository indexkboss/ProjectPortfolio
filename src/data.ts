import sentimentIcon from './assets/sentimentAnalysisIcon.png';
import cashPlusLogo from './assets/logos/cashPlus.jpg';
import sofrecomLogo from './assets/logos/Sofrecom.png';
import emsiLogo from './assets/logos/emsi.png';


import cPlusPlus from './assets/certifs/CourseraC++.png';
import negotiationCert from './assets/certifs/CourseraEN.png';
import javascriptCert from './assets/certifs/CourseraJS.png';
import softwareDesignCert from './assets/certifs/CourseraProjectManagement.png';
import pythonWebDataCert from './assets/certifs/CourseraPythonWeb.png';
import SuccessfulPresentation from './assets/certifs/Coursera_Successful_Presentation.jpg'


export type Category = 'dev' | 'data' | 'ai' | 'mobile' | 'LLM' | 'NLP' | 'computer-vision' | 'speech-processing' | 'web' | 'backend' | 'data-visualization';

export type Project = {
  id: string;
  index: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  categories: Category[];
  stack: string[];
  url: string;
  image: string;
  accent: string;
  details:string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  type: string;
  description: string;
  logo: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  duration: string;
  location: string;
  status: 'current' | 'past';
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  skills: string[];
  image: string;

};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const profile = {
  name: 'BOSSONY Khadija',
  firstName: 'Khadija',
  lastName: 'BOSSONY',
  initials: 'KB',
  field: 'AI & Big Data Engineering',
  roles: [
    // 'Software Developer',
    // 'Full-Stack Developer',
    'Data Science',
    'AI Engineering',
    'Machine Learning Engineering',
    'Data Engineering',
    'Big Data Engineering',
    'Deep Learning Engineering',
    'NLP Engineering',
    'Computer Vision Engineering',
    'Data Analyst',
  ],
  location: 'Casablanca, Morocco',
  email: 'bossonykhadijae@gmail.com',
  cvUrl: '#',
  available: true,
  bio: 'AI & Big Data Engineering student who\'s convinced that playing with data counts as a university degree. I build apps, train models, and occasionally make my computer do things it wasn\'t designed to do — all in the name of learning and caffeine consumption.',
  longBio: [
    "I'm an AI & Big Data Engineering student at EMSI Casablanca, which is a fancy way of saying I spend my days arguing with Python about indentation and my nights wondering if my model is actually smart or just really good at guessing. My work ranges from real-time crypto trackers (built during a bull run, tested during a bear market — timing is not my strong suit) to NBA analytics dashboards and generative AI tools that occasionally produce cursed images.",
    "I've survived internships at CashPlus as a data analyst and Sofrecom as a software engineer, where I learned three things: production bugs wait for no one, the last 10% of a project takes 90% of the time, and free office coffee is a personality trait. I'm always open to learning new things, building weird side projects, and pretending I understand transformers. Reach out if you have an idea worth building — or just want to debate whether tabs or spaces are superior (spoiler: it's spaces).",
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/indexkboss' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/khadijabossony' },
  ],
  stats: [
    { value: '24+', label: 'Projects built' },
    { value: '5', label: 'Certifications' },
    { value: '2', label: 'Internships' },
  ],
};

export const projects: Project[] = [
{
  id: 'lapmatch',
  index: '01',
  title: 'LapMatch',
  icon: '💻',
  tagline: 'Find the right laptop for your needs',
  description:
    'A mobile laptop recommendation app combining guided search, technical filters, and graph-based queries to help users find devices that fit their needs and budget.',
  categories: ['dev', 'data', 'mobile'],
  stack: [
    'Python',
    'FastAPI',
    'React Native',
    'Expo',
    'Neo4j',
    'Firebase',
    'Docker',
    'Web Scraping',
  ],
  url: 'https://github.com/riyadh03/Lapmatch',
  image:
    'https://images.unsplash.com/photo-1697124904055-79fbf576cae7?q=80&w=870&auto=format&fit=crop',
  accent: '#bef264',
  details:
    'LapMatch is a mobile application designed to simplify laptop selection through guided recommendations and advanced technical search. Users can explore laptops based on their intended use, budget, and requirements such as CPU, GPU, RAM, storage, screen size, and weight. The application uses React Native and Expo for the mobile interface, a FastAPI backend for API endpoints, and Neo4j to retrieve and filter laptop data through Cypher queries. Firebase Authentication supports user authentication, while Docker Compose helps run the backend and database development environment.',
},
{
  id: 'prep-ai',
  index: '02',
  title: 'PrepAI',
  icon: '🎙️',
  tagline: 'Practice interviews. Understand your performance.',
  description:
    'An AI-powered interview simulator combining LLM-based question generation, speech processing, and computer vision to help candidates practice and review their interview performance.',
  categories: [
    'ai',
    'LLM',
    'NLP',
    'computer-vision',
    'speech-processing',
    'web',
    'backend',
    'data-visualization',
  ],
  stack: [
    'Python',
    'Django',
    'React',
    'Vite',
    'Firebase',
    'Axios',
    'React Router',
    'Framer Motion',
    'Lucide React',
    'Recharts',
    'Whisper',
    'MediaPipe',
  ],
  url: 'https://github.com/indexkboss/ai-interview-simulator',
  image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
  accent: '#bef264',
  details:
    'PrepAI is an AI-powered interview practice platform designed to help candidates prepare for job interviews and understand their performance. It combines a React and Vite frontend with a Python and Django backend, conversational AI for interview questions, speech transcription and analysis, and computer vision for visual cues. Firebase supports authentication and session-related features, while Recharts is used to visualize performance indicators in the interview report. The project brings together full-stack development, LLM integration, natural language processing, audio analysis, and computer vision in one application.',
},
{
  id: 'chatbot-rag',
  index: '03',
  title: 'ChatBot RAG',
  icon: '🤖',
  tagline: 'Turning documents into an interactive knowledge base.',
  description:
    'A document question-answering assistant that combines semantic search and LLM-powered generation to answer questions about uploaded PDFs.',
  categories: ['ai', 'LLM', 'NLP', 'web'],
  stack: [
    'Python',
    'Streamlit',
    'LangChain',
    'ChromaDB',
    'OpenRouter',
    'GPT-4o',
    'PyPDF2',
    'OpenAI Embeddings',
    'uv',
  ],
  url: 'https://github.com/indexkboss/ChatBot_RAG',
  image: 'https://plus.unsplash.com/premium_photo-1677094310919-d0361465d3be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#a78bfa',
  details:
    'Developed an interactive document assistant using Retrieval-Augmented Generation (RAG). Users can upload multiple PDF files, extract and split their text into chunks, generate embeddings, and index the content in ChromaDB. At query time, the system retrieves the three most relevant chunks and supplies them as context to GPT-4o through OpenRouter. The Streamlit interface provides document management, conversational history, error feedback, and chat reset functionality.',
},
  {
  id: 'sentiment-analysis',
  index: '04',
  title: 'Sentiment Analysis',
  icon: sentimentIcon,
  tagline: 'Exploring how prompting shapes LLM predictions.',
  description:
    'A prompt engineering experiment comparing zero-shot, few-shot, and chain-of-thought strategies for binary sentiment classification using a locally hosted language model.',
  categories: ['ai', 'LLM', 'NLP', 'data'],
  stack: [
    'Python',
    'Jupyter Notebook',
    'Ollama',
    'LangChain',
    'langchain-ollama',
    'Hugging Face Datasets',
    'scikit-learn',
    'NumPy',
    'Pandas',
    'Matplotlib',
    'uv',
  ],
  url: 'https://github.com/indexkboss/Sentiment-Analysis',
  image: 'https://plus.unsplash.com/premium_photo-1684225764678-ae8fe7888e0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',

  accent: '#bef264',
  details:
    'This project investigates how prompt design affects the sentiment classification performance of a locally hosted large language model. Using the IMDB movie reviews dataset, it compares zero-shot, few-shot, and chain-of-thought prompting for binary positive-versus-negative classification. The experiments use Python, LangChain, and Ollama, with Hugging Face Datasets for data loading and scikit-learn for evaluation. F1-score results are compared across repeated runs using mean and standard deviation to examine performance and variability.',
},
{
  id: 'mlp-breast-cancer',
  index: '05',
  title: 'Breast Cancer Classification',
  icon: '🧬',
  tagline: 'Exploring neural networks for binary classification.',
  description:
    'A PyTorch-based multilayer perceptron that classifies breast tumor samples using numerical diagnostic features from the Wisconsin dataset.',
  categories: ['ai', 'data'],
  stack: [
    'Python',
    'PyTorch',
    'scikit-learn',
    'Pandas',
    'NumPy',
    'Jupyter Notebook',
    'Google Colab',
  ],
  url: 'https://github.com/indexkboss/MLP_Breast_Cancer_Wisconsin',
  image: 'https://images.unsplash.com/photo-1676313127709-ffa38b94c545?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#f9a8d4',
  details:
    'Built a multilayer perceptron to classify breast tumor samples as benign or malignant using 30 numerical features from the Breast Cancer Wisconsin Diagnostic dataset. The workflow includes data exploration, stratified train-validation-test splitting, feature standardization, mini-batch training with PyTorch, and evaluation using accuracy, precision, recall, F1-score, and a confusion matrix. Experiments compare Sequential and custom PyTorch architectures and investigate normal, constant, and Xavier weight initialization.',
},
{
  id: 'rnn-sequence-modeling',
  index: '06',
  title: 'Sequence Modeling with RNNs',
  icon: '🔁',
  tagline: 'Exploring recurrent networks for sequence learning and translation.',
  description:
    'A PyTorch deep learning experiment comparing RNN, LSTM, GRU, and Seq2Seq architectures on English-to-French sequence modeling.',
  categories: ['ai', 'NLP'],
  stack: [
    'Python',
    'PyTorch',
    'NumPy',
    'Matplotlib',
    'NLTK',
    'Jupyter Notebook',
    'Google Colab',
  ],
  url: 'https://github.com/indexkboss/RNN',
  image: 'https://images.unsplash.com/photo-1647356161576-4e80c6619a0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#93c5fd',
  details:
    'Explored recurrent neural network architectures for sequence modeling and experimental English-to-French translation. The notebook implements text normalization, vocabulary construction, special tokens, sequence padding, and mini-batch loading. It compares vanilla RNN, LSTM, and GRU models, then builds an LSTM-based encoder-decoder Seq2Seq architecture. Training loss and perplexity are tracked, while BLEU is used to investigate translation quality and highlight the limitations of a small, attention-free model.',
},
{
  id: 'cnn-computer-vision',
  index: '07',
  title: 'CNN & Computer Vision',
  icon: '👁️',
  tagline: 'Understanding how neural networks learn visual patterns.',
  description:
    'A PyTorch computer vision study exploring convolutional neural networks for handwritten digit classification on MNIST.',
  categories: ['ai', 'computer-vision', 'data-visualization'],
  stack: [
    'Python',
    'PyTorch',
    'Torchvision',
    'NumPy',
    'Matplotlib',
    'Jupyter Notebook',
    'Google Colab',
  ],
  url: 'https://github.com/indexkboss/CNN_et_Vision_Par_Ordinateur',
  image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#67e8f9',
  details:
    'Explored convolutional neural networks for handwritten digit classification using the MNIST dataset. The notebook covers image preprocessing, convolution and pooling operations, manual implementations of core concepts, and a LeNet-inspired CNN built with PyTorch. Experiments investigate padding configurations, visualize learned feature maps, and compare CNN performance with a multilayer perceptron (MLP). The study also examines model behavior and the importance of evaluating classification performance carefully.',
},
{
  id: 'prompt-engineering',
  index: '08',
  title: 'Prompt Engineering Lab',
  icon: '🧪',
  tagline: 'Exploring LLM prompting and multimodal AI with Python.',
  description:
    'A hands-on exploration of prompt design, multiple LLM providers, image generation, and aspect-based sentiment analysis.',
  categories: ['ai', 'LLM', 'NLP', 'computer-vision'],
  stack: [
    'Python',
    'LangChain',
    'OpenRouter',
    'Groq',
    'Ollama',
    'Hugging Face',
    'tiktoken',
    'Pillow',
    'uv',
  ],
  url: 'https://github.com/indexkboss/Prompt_Engineering',
  image: 'https://images.unsplash.com/photo-1791393278985-51db3f39ef45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#f0abfc',
  details:
    'Explored prompt engineering techniques through Python notebooks, including token counting with tiktoken, system and user messages, and interactions with cloud-hosted and locally running language models. Experimented with text-to-image generation and image description, and implemented an aspect-based sentiment analysis example that classifies laptop reviews by component and sentiment polarity. The project focuses on understanding LLM APIs, prompt structure, and structured outputs.',
},
{
  id: 'meal-finder',
  index: '09',
  title: 'MealFinder',
  icon: '🍽️',
  tagline: 'Discover recipes. Save your favorites.',
  description:
    'A recipe discovery web application built with ASP.NET Core, integrating Spoonacular for recipe search and details, Firebase Authentication, and SQL Server persistence.',
  categories: ['dev', 'web', 'backend'],
  stack: [
    'C#',
    '.NET 9',
    'ASP.NET Core MVC',
    'Entity Framework Core',
    'SQL Server',
    'Spoonacular API',
    'Firebase Authentication',
    'ASP.NET Core Identity',
    'Razor Views',
  ],
  url: 'https://github.com/indexkboss/mealFinderDotNet',
  image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',

  accent: '#bef264',
  details:
    'MealFinder is a recipe discovery web application that connects to the Spoonacular API to search recipes and retrieve detailed cooking information. It displays recipe titles, images, preparation times, serving sizes, instructions, and ingredients. The application uses ASP.NET Core MVC and Razor Views for its web interface, a dedicated service for external API calls, and Entity Framework Core with SQL Server for local data persistence. Firebase Authentication is integrated into the registration and sign-in flow, while user-related data and recipe information are represented through application models.',
},
{
  id: 'rag-fundamentals',
  index: '10',
  title: 'RAG Fundamentals',
  icon: '📄',
  tagline: 'Building a document-grounded question-answering pipeline.',
  description:
    'A Python RAG pipeline combining document processing, semantic search, vector storage, and LLM-based answer generation.',
  categories: ['ai', 'LLM', 'NLP'],
  stack: [
    'Python',
    'LangChain',
    'ChromaDB',
    'Hugging Face',
    'OpenRouter',
    'PyPDF',
    'uv',
  ],
  url: 'https://github.com/indexkboss/RAG_Fundamentales',
  image: 'https://plus.unsplash.com/premium_photo-1675404521308-2ceb136f3908?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#c4b5fd',
  details:
    'Implemented a retrieval-augmented generation pipeline for PDF-based question answering. The workflow extracts document text, splits it into overlapping chunks, generates embeddings using the gte-large model, and stores vectors in ChromaDB for semantic retrieval. Retrieved passages are combined with the user question and sent to a language model through OpenRouter using LangChain. The project explores persistent vector storage and the main components of a document-grounded LLM application.',
}
,
{
  id: 'react-native',
  index: '11',
  title: 'React Native Navigation',
  icon: '📱',
  tagline: 'Mobile navigation and state management with React Native.',
  description:
    'A mobile application exploring screen navigation, simulated authentication, and centralized state management.',
  categories: ['dev', 'mobile'],
  stack: [
    'React Native',
    'Expo',
    'JavaScript',
    'React Navigation',
    'React Context',
    'Zustand',
  ],
  url: 'https://github.com/indexkboss/react-app_Navigation',
  image: 'https://images.unsplash.com/photo-1687603921109-46401b201195?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#a78bfa',
  details:
    'Built a React Native application with a simulated login flow, a drawer navigator for accessing the task list and profile, and a stack navigator for task details. Used React Context to share authentication state and Zustand to manage the task list through centralized add and remove actions. The project explores navigation patterns and global state management in a mobile application.',
},
{
  id: 'image-search-engine',
  index: '12',
  title: 'Image Search Engine',
  icon: '🔍',
  tagline: 'Discover, filter, and collect photography in one place.',
  description:
    'A responsive image discovery application powered by the Unsplash API, featuring advanced filters, favorites, and customizable gallery views.',
  categories: ['dev', 'web'],
  stack: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'Unsplash API',
    'Fetch API',
    'LocalStorage',
  ],
  url: 'https://github.com/indexkboss/image-search-engine',
  image: 'https://plus.unsplash.com/premium_photo-1681487857509-abb58345e594?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  accent: '#67e8f9',
  details:
    'Built an interactive image discovery experience using vanilla JavaScript and the Unsplash API. The application supports keyword-based photo searches, orientation and color filters, search suggestions, pagination, and multiple gallery layouts. Users can preview and download images, manage a favorites collection, and switch between light and dark themes. LocalStorage preserves favorites and interface preferences across browser sessions.',
},

//   {
//     id: 'airvoyage',
//     index: '02',
//     title: 'AirVoyage',
//     icon: '🛫',
//     tagline: 'A travel platform for discovering flights',
//     description:
//       'Find flights, track fares, and book trips you definitely can afford. Live search, price alerts, and a UI fast enough to impulse-book before you reconsider.',
//     categories: ['dev'] ,
//     stack: ['React', 'Node.js', 'APIs'],
//     url: '#',
//     image:
//       'https://images.pexels.com/photos/731281/pexels-photo-731281.jpeg',
//     accent: '#ff5a3c',
//     details: 'AirVoyage is a travel platform that allows users to discover and book flights. It provides real-time flight information, price tracking, and a user-friendly interface for planning trips.'
//   },
//   {
//     id: 'skillshare',
//     index: '03',
//     title: 'SkillShare',
//     icon: '👩🏻‍🏫',
//     tagline: 'A platform for sharing and learning skills',
//     description:
//       'A peer-to-peer learning platform where you can teach what you know and learn what you don\'t. Think of it as a study group, but nobody ghosts you.',
//     categories: ['dev'],
//     stack: ['React', 'Socket.io', 'Firebase'],
//     url: '#',
//     image:
//       'https://plus.unsplash.com/premium_photo-1683880731734-8723ebf9e78e?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
//     accent: '#a3e635',
//     details: 'SkillShare is a platform that enables users to share and learn skills from each other. It allows users to create and join learning communities, participate in skill-sharing sessions, and access a variety of educational resources.'
//   },
  // {
  //   id: 'traffic-vision',
  //   index: '18',
  //   title: 'Traffic Vision',
  //   icon: '🚦',
  //   tagline: 'Real-time vehicle counting from CCTV',
  //   description:
  //     'A YOLO-based system that counts cars from traffic feeds so you don\'t have to stand on a bridge with a clipboard. Writes aggregates to a time-series DB for later over-analysis.',
  //   categories: ['ai'],
  //   stack: ['Python', 'YOLO', 'OpenCV', 'PostgreSQL'],
  //   url: '#',
  //   image:
  //     'https://plus.unsplash.com/premium_photo-1749040967110-62a002bb39ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //   accent: '#bef264',
  //   details: 'Traffic Vision is a real-time vehicle counting system that uses YOLO-based computer vision to analyze traffic feeds. It provides insights into traffic patterns and can be used for urban planning and traffic management.'
  // },
];

export const experience: Experience[] = [
  {
    company: 'EMSI',
    role: 'AI & Data Engineering Intern',
    period: 'August 2026 — September 2026',
    duration: '2 months',
    location: 'Casablanca, Morocco',
    type: 'Full-Time',
    //description:
      // 'Developed a hybrid fraud detection system by evaluating XGBoost, Isolation Forest, and Logistic Regression, and built a Streamlit dashboard for transaction risk analysis, explainable predictions, analyst validation, and review history.',
    //'X — Accomplished: Developed an end-to-end machine learning fraud detection system.Y — Measured by: The high-risk segment contained 25.2% actual fraud cases, compared with a 3.5% baseline.Z — By doing: Engineering features, evaluating multiple models, and implementing explainability and analyst-review workflows.',
      description: `• Developed an end-to-end machine learning system for banking fraud detection.
• Achieved a 25.2% fraud rate in the high-risk segment, compared with a 3.5% dataset baseline.
• Engineered transaction features, evaluated XGBoost, Isolation Forest, and Logistic Regression, and built a Streamlit dashboard with SHAP explanations, analyst validation, and SQLite decision tracking.`,
    logo: emsiLogo,
  },
  {
    company: 'CashPlus',
    role: 'Data Analyst Intern',
    period: 'July 2025 — September 2025',
    duration: '2 months',
    location: 'Casablanca, Morocco',
    type: 'Full-Time',
    description: `• Supported business analysis and geographic visualization of CashPlus agencies.
• Produced geographic analyses and Power BI visualizations to make agency and population data easier to explore and interpret.
• Cleaning and matching datasets with Pandas and TheFuzz, processing geographic data with GeoPandas and Shapely, and creating maps and visualizations with Python and Power BI.`,
    logo: cashPlusLogo,
  },
  {
    company: 'Sofrecom',
    role: 'Software Engineer Intern',
    period: 'July 2024 — August 2024',
    duration: '2 months',
    location: 'Casablanca, Morocco',
    type: 'Full-Time',
    description: `• Contributed to the development of telecom network planning tools.
• Delivered frontend components and backend API integrations as part of the application's feature development.
• Building user interfaces with Angular and TypeScript, integrating backend APIs, and collaborating within an Agile development workflow.`,
    logo: sofrecomLogo,
  },
];

export const education: Education[] = [
  {
    school: 'EMSI',
    degree: 'Master\'s in Artificial Intelligence & Big Data Engineering',
    period: '2025 — 2027',
    duration: '2 years',
    location: 'Casablanca, Morocco',
    status: 'current',
  },
  {
    school: 'EMSI',
    degree: 'Preparatory Cycle in Engineering',
    period: '2022 — 2025',
    duration: '3 years',
    location: 'Casablanca, Morocco',
    status: 'past',
  },
  {
    school: 'Chawki Highschool',
    degree: 'Baccalaureate in Physics Science with Honors',
    period: '2019 — 2022',
    duration: '3 years',
    location: 'Casablanca, Morocco',
    status: 'past',
  },
];

export const certifications: Certification[] = [
{
    title: 'Using Python to Access Web Data',
    issuer: 'University of Michigan',
    date: 'Jun 1, 2025',
    verifyUrl: 'https://coursera.org/share/96667aaf8e499c98f604899cadb6882b',
    skills: ['Python', 'Web Scraping', 'APIs', 'JSON'],
    image: pythonWebDataCert,
  },
  {
    title: 'Successful Negotiation: Essential Strategies and Skills',
    issuer: 'University of Michigan',
    date: 'Jan 24, 2025',
    verifyUrl: 'https://www.coursera.org/verify/66DM8ST9LLW8',
    skills: ['Negotiation', 'Communication', 'Business Strategy'],
    image: negotiationCert,
  },
  {
    title: 'Interactivity with JavaScript',
    issuer: 'University of Michigan',
    date: 'Jan 24, 2025',
    verifyUrl: 'https://coursera.org/share/88dbbc8c3d0b8cb8cc10cbb601c8073e',
    skills: ['JavaScript', 'DOM', 'Web Development'],
    image: javascriptCert,
  },
    {
    title: 'Introduction à la programmation orientée objet (en C++)',
    issuer: 'EPFL',
    date: 'Jan 25, 2025',
    verifyUrl: 'https://coursera.org/share/7c08a1f056276303a2061201b8b854aa',
    skills: ['C++', 'OOP', 'Programming'],
    image: cPlusPlus,
  },
  {
    title: 'Software Engineering: Software Design and Project Management',
    issuer: 'HKUST',
    date: '2025',
    verifyUrl: 'https://coursera.org/share/c5bbb7d15c52338d853798a1f9d0f992',
    skills: ['Software Design', 'Project Management', 'Agile'],
    image: softwareDesignCert,
  },
    {
    title: 'Successful Presentation',
    issuer: 'University of Colorado Boulder',
    date: 'June 27, 2024',
    verifyUrl: 'https://coursera.org/share/9b4c2e9553a577751059810b20c35286',
    skills: ['Public Speaking', 'Verbal Communication Skills', 'Business Writing', 'Adaptability','Presentations'],
    image: SuccessfulPresentation,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'TypeScript',
      'C',
      'C++',
      'C#',
      'SQL',
      'HTML5',
      'CSS3',
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'React',
      'React Native',
      'Expo',
      'Angular',
      'Vue.js',
      'Next.js',
      'Node.js',
      'Django',
      'Flask',
      'FastAPI',
      'Symfony',
      'ASP.NET Core',
      'Bootstrap',
      'Tailwind CSS',
      // 'Redux',
      // 'Zustand',
      'MediaPipe',
    ],
  },
  {
    title: 'Databases',
    skills: [
      'MySQL',
      'PostgreSQL',
      'SQLite',
      'SQL Server',
      'Oracle',
      'SQL*Plus',
      'MongoDB',
      'Neo4j',
      'Redis',
      'Cassandra',
      'NoSQL',
      'Firebase Firestore',
      'ChromaDB',
    ],
  },
  {
    title: 'AI, ML & Data Science',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Computer Vision',
      'CNN',
      'RNN',
      'LSTM',
      'GRU',
      'MLP',
      'Seq2Seq',
      'Natural Language Processing',
      'Sentiment Analysis',
      'Tokenization',
      'Embeddings',
      'Transfer Learning',
      'Model Evaluation',
      'Feature Engineering',
      'Anomaly Detection',
      'XGBoost',
      'Isolation Forest',
      'SHAP',
      'GeoPandas',
      'Shapely',
      'Data Analysis',
      'Big Data',
      'Apache Spark',
      'Hadoop'
    ],
  },
  {
    title: 'Generative AI & LLMs',
    skills: [
      'Large Language Models',
      'Generative AI',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'ChromaDB',
      'Hugging Face',
      'OpenRouter',
      'Groq',
      'Ollama',
      'OpenAI API',
      'Vector Search',
      'Semantic Search',
      'Document Processing',
      'LLM Evaluation',
      'AI Agents',
      'Speech Processing',
      'Whisper',
    ],
  },
  {
    title: 'Data & Business Intelligence',
    skills: [
      'ETL',
      'Data Warehousing',
      'Business Intelligence',
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning',
      'Data Visualization',
      'Geospatial Analysis',
      'Power BI',
      // 'Tableau',
      // 'Excel',
      'Reporting',
      'Data Integration',
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      'Git',
      'GitHub',
      'GitLab',
      'Docker',
      'Postman',
      'Firebase',
      'Jupyter Notebook',
      'Google Colab',
      'VS Code',
      'Linux',
      'uv',
      'Jira',
      'Taiga',
      'Kubernetes',
      'Web Scraping',
      'Agile',
      // 'WebGL',
      // 'GLSL',
      // 'A* Algorithm',
      // 'Canvas',
    ],
  },
];
