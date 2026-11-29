/**
 * The research, by area: a selection of papers in zoo-apps/papers.
 *
 * Each title is the paper's own \title (author line and report number
 * dropped). Each sentence says what the paper is ABOUT, read from its
 * abstract; it does not repeat a result, and a result is never stated here as
 * a fact. A paper's id must be a directory in the corpus, which the unit test
 * checks, and the list is a selection, never a count.
 */

export type Paper = { paper: string; title: string; about: string };
export type Area = { id: string; title: string; intro: string; papers: Paper[] };

export const AREAS: Area[] = [
  {
    id: 'conservation',
    title: 'Conservation AI',
    intro: 'Machine learning for monitoring wildlife, habitat and land, and for keeping the data that results out of the wrong hands.',
    papers: [
      { paper: 'zoo-conservation-ai', title: 'Conservation AI: Deep Learning for Wildlife Population Monitoring and Habitat Assessment', about: 'A pipeline that identifies species in camera-trap images and estimates populations and habitat quality.' },
      { paper: 'zoo-species-classification', title: 'Few-Shot Visual Recognition for Biodiversity Monitoring', about: 'Recognising species from a handful of labelled images, using the structure of the taxonomy.' },
      { paper: 'zoo-habitat-modeling', title: 'Neural Habitat Modeling: Predicting Species Distribution Under Climate Change', about: 'A graph neural network for habitat suitability, landscape connectivity and migration corridors under climate scenarios.' },
      { paper: 'zoo-satellite-ecology', title: 'Satellite-Based Ecological Monitoring: Deep Learning for Land Use Change Detection', about: 'Detecting deforestation and habitat fragmentation from time series of satellite imagery.' },
      { paper: 'zoo-wildlife-tracking', title: 'Decentralized Wildlife Tracking: Privacy-Preserving Animal Movement Analytics on Blockchain', about: 'Analysing animal movement without exposing the precise locations poachers could use.' },
      { paper: 'zoo-mobile-inference', title: 'Mobile Inference for Field Conservation: On-Device Species Recognition', about: 'Compressing species-recognition models to run offline on phones and field sensors.' },
      { paper: 'zoo-citizen-science', title: 'Citizen Science Platform: Gamified Biodiversity Data Collection', about: 'Collecting biodiversity observations from volunteers while correcting for the biases in where and when they look.' },
      { paper: 'zoo-carbon-credits', title: 'Verifiable Carbon Credits: MRV Infrastructure for Nature-Based Solutions', about: 'Measurement, reporting and verification for nature-based carbon claims, aimed at making them auditable.' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning and model architecture',
    intro: 'How language models are trained, adapted, retrieved from and remembered with, with the aim of making that work cheaper to reproduce.',
    papers: [
      { paper: 'hllm-training-free-grpo', title: 'HLLM: Hamiltonian Large Language Models with Training-Free Group Relative Policy Optimization', about: 'Improving a frozen language model by curating experiences in its context rather than updating its weights.' },
      { paper: 'zoo-hamiltonian-llm', title: 'Hamiltonian Large Language Models: Energy-Based Inference for Zoo AI', about: 'Reformulating autoregressive language modelling with a conserved energy function that governs inference.' },
      { paper: 'zoo-gym-grpo-continuous', title: 'Continuous GRPO: Training-Free Preference Optimization for Federated Language Models', about: 'Keeping a library of short natural-language strategies that is injected at inference time in place of gradient updates.' },
      { paper: 'zoo-bitdelta-deltasoup', title: 'BitDelta and DeltaSoup: Personalized and Community AI through Compact Model Updates', about: 'Compressing the difference between a base and a fine-tuned model, and merging many such differences robustly.' },
      { paper: 'embedding-7680', title: 'High-Dimensional Embedding Spaces for Semantic Search: The Case for 7680 Dimensions', about: 'An analysis of embedding dimensionality for semantic search, and the reranker built around one choice of it.' },
      { paper: 'zip-002-zen-reranker', title: 'ZIP-002: Zen-Reranker Integration for Decentralized Semantic Optimization', about: 'A proposal for a reranking and embedding model whose outputs share one dimensionality across models.' },
      { paper: 'experience-ledger-dso', title: 'Experience Ledger: Decentralized Semantic Optimization for Large Language Models', about: 'A shared, content-addressed library of natural-language insights that guide model behaviour through context.' },
      { paper: 'zoo-ai-research-agenda', title: 'The Zoo AI Research Agenda: Decentralized, User-Owned, Conservation-Aligned AI', about: 'A programme of six technical thrusts, from energy-based inference to education and spatial agents.' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and cryptography',
    intro: 'Computing on, storing and sharing sensitive data, including conservation data and model weights, without handing it to a third party.',
    papers: [
      { paper: 'zoo-fhe-ai', title: 'Zoo FHE: Privacy-Preserving AI Training and Inference on the Zoo Network', about: 'Using fully homomorphic encryption so models can be trained and queried while their inputs stay encrypted.' },
      { paper: 'zoo-fhe', title: 'Threshold Fully Homomorphic Encryption on Zoo Network: GPU-Accelerated Confidential Computation', about: 'Threshold homomorphic encryption schemes and a GPU implementation of their expensive steps.' },
      { paper: 'zoo-pq-crypto', title: 'Post-Quantum Cryptography Suite for Zoo Network', about: 'Applying the three NIST post-quantum standards, and a lattice-based threshold signature, in one system.' },
      { paper: 'zoo-threshold-signatures', title: 'Chain-Native Threshold Signatures: FROST and CGGMP21 on Zoo Network’s T-Chain', about: 'Threshold signing in which the parties holding key shares are the system’s own participants.' },
      { paper: 'zoo-mpc-custody', title: 'Zoo MPC: Threshold Custody for AI Model Weights and Research Assets', about: 'Requiring several parties to authorise access to model weights and sensitive research data.' },
      { paper: 'zoo-zchain-zkp', title: 'Z-Chain: A Universal Zero-Knowledge Proof Platform with Post-Quantum Security', about: 'A shared substrate for producing, verifying and composing zero-knowledge proofs.' },
      { paper: 'zoo-ai-memory', title: 'Sovereign AI Memory: Persistent, Private, and Portable Agent State', about: 'Encrypted, portable memory that an AI agent’s owner, not a provider, controls.' },
      { paper: 'zip-0803-encrypted-sqlite-replication', title: 'ZIP-0803: Encrypted SQLite Replication for Zoo Services', about: 'Continuously replicating encrypted SQLite databases to object storage, with a stated recovery objective.' },
    ],
  },
  {
    id: 'governance',
    title: 'Governance and open science',
    intro: 'Coordinating, funding and reviewing research in the open, and keeping datasets and learning materials public.',
    papers: [
      { paper: 'zoo-desci-platform', title: 'Decentralized Science on Zoo Network: Open Research Coordination with Verifiable Provenance', about: 'A design for recording provenance, data and funding decisions of research in the open.' },
      { paper: 'zoo-research-coordination', title: 'Decentralized Research Coordination: Federated Experiment Management for DeSci', about: 'Pre-registering hypotheses and coordinating experiments across independent laboratories.' },
      { paper: 'zoo-dao-research-governance', title: 'Research DAO Governance: On-Chain Peer Review and Funding for Open Science', about: 'A design for double-blind peer review and funding votes for research proposals.' },
      { paper: 'zoo-dao-governance', title: 'Zoo DAO: Decentralized Governance for Open Science Research', about: 'How an organisation could govern research funding, peer review and intellectual property by vote.' },
      { paper: 'zoo-data-commons', title: 'Zoo Data Commons: A Decentralized Repository for Open Biodiversity Datasets', about: 'A repository design for open biodiversity data that follows the FAIR principles and tracks provenance.' },
      { paper: 'zoo-educational-ai', title: 'Educational AI for Conservation: Adaptive Learning Systems', about: 'Adaptive, multi-language conservation education for learners from field biologists to the general public.' },
      { paper: 'zoo-avatar-tutors', title: 'Specialized Avatar Tutors: Personalized Learning with Prerequisite Scaffolding', about: 'Subject tutors that model what a learner already knows and sequence material by prerequisite.' },
    ],
  },
  {
    id: 'protocol',
    title: 'Network, token and securities papers',
    intro:
      'The corpus also holds papers on a blockchain network, its token and digital securities. They are research papers about designs. The designs are not programmes of the foundation.',
    papers: [
      { paper: 'zoo-network-architecture', title: 'Zoo Network: Decentralized AI Training and Inference Layer with Semantic Optimization', about: 'An architecture paper for a blockchain layer that carries the experience-ledger and policy-optimisation work above.' },
      { paper: 'zoo-tokenomics', title: 'Zoo Network Tokenomics: Fair Distribution Through Complete Airdrop', about: 'A design paper on how a network token could be distributed.' },
      { paper: 'zoo-2025-securities-and-dao', title: 'Zoo 2025: Digital Securities, Quantum-Secure Settlement, and the Holographic Consensus DAO', about: 'A paper on digital-securities settlement and DAO governance, with the team and mission it descends from.' },
    ],
  },
];
