/* =============================================================================
   Portfolio content. Source of truth: the current résumé and additional portfolio projects.
   Edit text here; main.js renders it.
   ========================================================================== */
window.PORTFOLIO = {
  profile: {
    name: 'K G Harish Patel',
    first: 'Harish',
    title: 'Computer Science Undergraduate',
    interests: ['Computer vision', '3D reconstruction', 'Object detection', 'Efficient edge deep learning', 'LLM evaluation'],
    summary: 'Final-year Computer Science undergraduate with hands-on work in 3D reconstruction, object detection and efficient on-device inference. At ProEmbSys Technologies, I build a real-time PCB defect-inspection system, turning open-ended production problems into measurable questions and evaluating every model change against baselines on precision, recall and mAP@0.5.',
    location: 'Bengaluru, India',
    email: 'kgharishpatel@gmail.com',
    github: 'https://github.com/harishhh-paaatel',
    linkedin: 'https://www.linkedin.com/in/kg-harish-patel',
    resume: 'https://drive.google.com/file/d/14ylrHrEkwWLMHypyvPmKAjQSWUyaSI0F/view?usp=sharing'
  },

  skills: [
    { group: 'Languages', items: ['Python', 'C', 'SQL', 'JavaScript', 'TypeScript'] },
    { group: 'ML & Vision', items: ['PyTorch', 'Scikit-learn', 'OpenCV', 'YOLOv8', 'MobileNet-SSD', 'TensorFlow Lite', 'Open3D', 'LoRA / QLoRA', 'RAG', 'GraphRAG'] },
    { group: 'Systems & Tools', items: ['Linux', 'Git', 'Docker', 'FastAPI', 'PostgreSQL', 'SQLite', 'NumPy', 'Pandas', 'NetworkX', 'AirSim', 'Unreal Engine', 'Jenkins CI/CD'] },
    { group: 'Research methods', items: ['Experimental design', 'Baseline comparisons', 'Trade-off studies', 'Precision / recall / mAP evaluation', 'Dataset validation', 'Error analysis'] }
  ],

  /* The four doors. Order here is the order on the wall. */
  categories: [
    { id: 'software', plate: 'Software & Web Development', short: 'Software & Web', tone: 'terracotta',
      blurb: 'Building scalable applications, backend systems and interactive digital experiences through thoughtful engineering.' },
    { id: 'ai', plate: 'AI / ML & Research', short: 'AI / ML & Research', tone: 'umber',
      blurb: 'Agentic systems, local generative models and parameter-efficient fine-tuning, built on controlled experiments and honest baselines.' },
    { id: 'app', plate: 'App Development', short: 'App Development', tone: 'clay',
      blurb: 'Applications built with an internship team to inspect printed circuit boards automatically.' },
    { id: 'embedded', plate: 'Embedded Systems & Intelligent Systems', short: 'Embedded & Intelligent', tone: 'walnut',
      blurb: 'Vision and machine learning on constrained hardware, and simulated autonomous drone navigation: work measured in accuracy, latency and reconstruction quality.' }
  ],

  /* Canonical project registry. Every project exists exactly once, here, with one primary category
     and a stable id. Category pages are built by filtering this list; nothing is copied per category.
     role: 'Individual' | 'Team' (omitted where the source does not say).
     Only documented facts are listed; nothing here is a benchmark or an estimate. */
  projects: [
    {
      id: 'libcheck', category: 'software', type: 'Full-stack web application', kicker: 'Web application',
      title: 'LibCheck — Full-Stack Library Management System',
      links: [{ label: 'View on GitHub', href: 'https://github.com/harishhh-paaatel/LibCheck' }],
      role: 'Individual',
      status: 'completed',
      summary: 'A library management system with a FastAPI REST API, SQLite database and a plain JavaScript frontend. Members search and reserve books, and librarians run the circulation desk.',
      stack: ['Python', 'FastAPI', 'SQLAlchemy 2', 'SQLite', 'Alembic', 'JavaScript', 'Docker'],
      points: [
        'Built a REST API with FastAPI, SQLAlchemy 2, SQLite and Alembic migrations, with a plain HTML, CSS and JavaScript frontend.',
        'Added member, librarian and admin roles with Argon2 password hashing, 30-minute tokens and lockout after 5 wrong passwords.',
        'Implemented borrowing, renewals, returns, fines and a reservation queue with a 24-hour collection window.',
        'Added ranked search that handles partial words and small typos, plus analytics, email reminders and an audit log of every change.'
      ],
      art: 'books'
    },
    {
      id: 'graphrag', category: 'software', type: 'Backend service · LLM pipeline', kicker: 'Backend · LLM service',
      title: 'GraphRAG Knowledge System',
      links: [{ label: 'View on GitHub', href: 'https://github.com/harishhh-paaatel/GraphRAG-Knowledge-System' }],
      role: 'Individual',
      status: 'completed',
      summary: 'A FastAPI service that combines vector and graph search over documents. Combined retrieval reached 100% Recall@3 at 30 ms.',
      stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'FAISS', 'NetworkX', 'Sentence-Transformers', 'React', 'TypeScript', 'Docker'],
      points: [
        'Stored source records in SQLite and built rebuildable FAISS vector and NetworkX graph indexes.',
        'Combined vector search and breadth-first graph traversal with Reciprocal Rank Fusion. Graph search alone reached 68.8% Recall@3.',
        'Returned partial results on subsystem failure and used thread-safe index snapshots and asynchronous background jobs.',
        'Verified the service with 1,500+ automated tests and packaged the FastAPI backend and React interface with Docker Compose.'
      ],
      art: 'graph'
    },
    {
      id: 'adsight', category: 'software', type: 'Full-stack analytics dashboard', kicker: 'Web application · Analytics',
      title: 'AdSight — Campaign Analytics & Optimization Platform',
      links: [{ label: 'View on GitHub', href: 'https://github.com/harishhh-paaatel/adsight-campaign-analytics' }],
      role: 'Individual',
      status: 'completed',
      summary: 'A full-stack campaign analytics and optimization dashboard built on simulated ad-platform data, with budget pacing, rule-based recommendations and CSV reports.',
      stack: ['Angular', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic', 'ECharts', 'Docker'],
      points: [
        'Built an Angular dashboard with KPI cards, trend charts, campaign, keyword and conversion views on a FastAPI and PostgreSQL backend.',
        'Added budget pacing alerts and 13 deterministic, rule-based optimization recommendations.',
        'Exports 7 CSV reports and a printable report view.',
        'All data is simulated by a mock provider. It is not connected to, or affiliated with, any ad platform.'
      ],
      art: 'graph'
    },
    {
      id: 'autoops', category: 'ai', type: 'Planned engineering project', kicker: 'Agentic AI · DevOps automation · Upcoming',
      status: 'upcoming',
      role: 'Team', roleNote: 'Planned as a team project',
      title: 'AutoOps AI',
      summary: 'An agentic AI-based DevOps automation system designed to automate infrastructure operations through specialised AI agents.',
      concept: 'Instead of one monolithic tool, specialised AI agents each take responsibility for a part of infrastructure operations, working together as a single DevOps automation system.',
      stack: [],
      points: [],
      links: [],
      art: 'agent'
    },
    {
      id: 'wan-video', category: 'ai', type: 'Local generative AI system', kicker: 'AI video generation · Built for my internship company',
      title: 'Local GPU-Powered AI Video Generation System',
      role: 'Individual',
      status: 'completed',
      summary: 'A local AI video generation system built on Wan 2.0. It runs on my laptop’s own GPU, so videos are generated without paying per-generation credits.',
      problem: 'Hosted video-generation services charge credits for every generation, while the internship company needed video for its advertising and promotional content.',
      stack: ['Wan 2.0', 'Local GPU'],
      points: [
        'Integrated Wan 2.0 into a local video generation workflow.',
        'Generation runs on the available local GPU, not on a cloud platform.',
        'No per-generation credit requirement.',
        'Built for a practical company use case: advertising and promotional content.'
      ],
      note: 'Speed and output depend on the GPU available. No benchmarks are claimed.',
      art: 'video'
    },
    {
      id: 'lora', category: 'ai', type: 'LLM fine-tuning study', kicker: 'LLM research',
      title: 'LoRA / QLoRA LLM Fine-Tuning & Benchmarking',
      links: [{ label: 'View on GitHub', href: 'https://github.com/harishhh-paaatel/LLM-Fine-Tuning-LoRA-QLoRA' }],
      role: 'Individual',
      status: 'completed',
      summary: 'A reproducible pipeline for fine-tuning Qwen2.5-1.5B on SciQ and exploring the benchmark results in a React dashboard.',
      stack: ['PyTorch', 'Hugging Face PEFT', 'LoRA', 'QLoRA', 'FastAPI', 'React'],
      points: [
        'Configured LoRA in FP16 and QLoRA in 4-bit NF4.',
        'Evaluated the NF4 baseline on 1,000 test questions on a 4 GB GPU. It scored 34.3% normalized exact match with peak memory of 1,142 MiB.',
        'Blocked training when data checks found duplicates or leakage between training and test sets.',
        'Served results through FastAPI and React, with 176 pytest tests and continuous integration.'
      ],
      art: 'adapter'
    },
    {
      id: 'missing-component', category: 'app', type: 'Internship project · team', kicker: 'PCB inspection · Internship',
      title: 'Missing Component Detection System',
      role: 'Team',
      status: 'completed',
      summary: 'An application developed during my internship, as part of a team, that identifies missing electronic components on PCBs through an inspection workflow.',
      problem: 'Missing components have to be caught during board inspection. This application automates that check.',
      stack: [],
      points: [
        'Developed by an internship team, not independently.',
        'Identifies missing electronic components on PCBs through an inspection workflow.',
        'A separate application from the Missing PCB Trace Detection System.'
      ],
      art: 'components'
    },
    {
      id: 'missing-trace', category: 'app', type: 'Internship project · team', kicker: 'PCB inspection · Internship',
      title: 'Missing PCB Trace Detection System',
      role: 'Team',
      status: 'completed',
      summary: 'An internship project, developed by a team, that identifies missing PCB traces before electronic components are placed on the board.',
      problem: 'A missing trace should be found while the board is still bare, before components are placed on it.',
      stack: [],
      points: [
        'Developed by an internship team, not independently.',
        'Detects missing traces before component placement.',
        'A separate application from the Missing Component Detection System.'
      ],
      art: 'trace'
    },
    {
      id: 'pcb-defect', category: 'embedded', type: 'Internship project · vision on edge hardware', kicker: 'Internship · ProEmbSys Technologies',
      title: 'Real-time PCB Defect Inspection',
      status: 'ongoing',
      summary: 'A real-time vision system that detects four PCB defect classes and is profiled for latency, FPS, memory and energy on constrained hardware.',
      stack: ['Python', 'OpenCV', 'YOLOv8', 'MobileNet-SSD', 'TensorFlow Lite'],
      points: [
        'Developed a real-time Python/OpenCV vision system detecting 4 PCB defect classes (shorts, opens, missing solder, misalignment).',
        'Fine-tuned YOLOv8 and MobileNet-SSD through transfer learning, running per-class error analysis to trace and reduce false positives.',
        'Evaluated every model iteration against the prior baseline on precision, recall and mAP@0.5, accepting only non-regressing changes.',
        'Profiled latency, FPS, SRAM/Flash footprint and energy on constrained hardware, documenting accuracy-efficiency trade-offs.'
      ],
      note: 'Internship work, described at a high level only.',
      art: 'pcb'
    },
    {
      id: 'drone', category: 'embedded', type: 'Simulation · 3D reconstruction', kicker: 'Drone navigation',
      title: 'DroneSwim — Drone Navigation & 3D Reconstruction',
      links: [{ label: 'View on GitHub', href: 'https://github.com/harishhh-paaatel/dronetwin' }],
      status: 'completed',
      summary: 'An AirSim drone simulator with three flight modes that captures depth and color images for 3D reconstruction in Open3D.',
      stack: ['Python', 'AirSim', 'OpenCV', 'Open3D', 'NumPy', 'Pygame'],
      points: [
        'Implemented depth-based obstacle avoidance, a state-machine explorer and gamepad control.',
        'Split depth frames into three regions and added a 1.5-second cooldown to prevent the explorer from oscillating between states.',
        'Captured 200 RGB-D frames with six-degree-of-freedom poses and fused them into a point cloud and a Poisson mesh with Open3D.',
        'Placed 2nd at the Innovotsava 2026 Drone Fair, judged on innovation and technical problem-solving.'
      ],
      outcomes: ['2nd place, Innovotsava 2026 Drone Fair'],
      art: 'drone'
    }
  ],

  /* Timeline for the "story" section, newest first. */
  story: [
    {
      year: '2026', period: 'Sep 2026 — Now',
      title: 'Project Intern, Edge AI & Machine Vision', org: 'ProEmbSys Technologies Pvt. Ltd., Bengaluru',
      points: [
        'Owned design through delivery of a real-time Python and OpenCV service that detects four classes of PCB defects.',
        'Benchmarked YOLOv8 and MobileNet-SSD on 1,650 test images. The best model achieved 0.85 precision, 0.81 recall and 85% mAP@0.5.',
        'Reduced false positives by 10% through per-class root-cause analysis and reproducible release criteria.',
        'Profiled latency, frame rate and memory on edge hardware and translated QA requirements into testable acceptance criteria.'
      ]
    },
    {
      year: '2025', period: 'Jul 2025 — Now',
      title: 'Co-Founder & Content Lead', org: 'Coding Kannadiga (YouTube)',
      points: ['Published 90 tutorials on Python, data structures and algorithms, and AI.']
    },
    {
      year: '2025', period: '2025',
      title: 'Certifications', org: 'Forage · Intel',
      points: ['JPMorgan Chase Software Engineering Job Simulation (Forage, 2025).', 'Deloitte Cyber Job Simulation (Forage, 2025).', 'AI Aware (Intel, 2025).']
    },
    {
      year: '2024', period: 'Sep 2024 — Dec 2024',
      title: 'Artificial Intelligence Intern', org: 'Tech Mindsparc Innovations Pvt. Ltd., Remote',
      points: [
        'Developed reusable, object-oriented Python modules for supervised classification with Scikit-learn, Pandas and NumPy.',
        'Built data-validation and feature-extraction pipelines that rejected malformed input before training.',
        'Designed a metric-based evaluation gate that rejected any change regressing model performance, keeping results reproducible.',
        'Delivered features across four months of remote Agile sprints using Git and peer code review.'
      ]
    },
    {
      year: '2023', period: 'Sep 2023 — June 2027 (expected)',
      title: 'B.E. in Computer Science and Engineering', org: 'Maharaja Institute of Technology, Mysore',
      points: ['Relevant coursework: Data Structures & Algorithms, Analysis & Design of Algorithms, Machine Learning, Operating Systems, Computer Architecture, DBMS (SQL), OOP.']
    }
  ]
};
