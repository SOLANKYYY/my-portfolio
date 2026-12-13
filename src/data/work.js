const repo = (name) => `https://github.com/SOLANKYYY/${name}`;
export const projectCategories = ["All", "AI & ML", "Computer vision", "LLMs", "Web apps", "Cybersecurity", "Data science"];

export const selectedProjects = [
  {
    title: "RetinaBridge",
    category: "Computer vision",
    categories: ["AI & ML", "Computer vision"],
    image: { src: "/projects/retinabridge.jpg", alt: "RetinaBridge retinal-image review interface", caption: "Interface preview" },
    art: "retina",
    description:
      "A retinal-image research prototype: taking a trained MATLAB network into browser-based ONNX inference, with image enhancement and visual explanations. Built for demonstration, not clinical diagnosis.",
    tags: ["Python", "ONNX Runtime", "Flask", "Computer vision"],
    github: repo("RetinaBridge"),
    demo: "https://retina-bridge.vercel.app/",
    details: [{label:"Engineering",text:"Converted a MATLAB network into an ONNX-backed Python service, with a browser interface for image upload and review."},{label:"Interpretability",text:"Pairs model output with image enhancement, Grad-CAM attention, and a printable report."},{label:"Scope",text:"Research demonstration. Broader evaluation of the deployed pipeline remains necessary."}],
  },
  {
    title: "Signal Desk",
    category: "Cybersecurity",
    categories: ["Web apps", "Cybersecurity"],
    image: { src: "/projects/signal-desk.png", alt: "Signal Desk sign-in page for the intelligence and database workspace", caption: "Interface preview" },
    art: "signal",
    description:
      "A cyber threat intelligence workspace for exploring security reports, searching PDF evidence, and recording analyst decisions. Makes sources and rule-based assessments easy to inspect.",
    tags: ["Python", "Flask", "MongoDB", "JavaScript"],
    github: repo("signal-desk"),
    details: [{label:"Evidence workflow",text:"Search extracted PDF passages, follow source references, and inspect related reports and entities."},{label:"Analyst controls",text:"Record verdicts, reasoning, and alert acknowledgements separately from automatic rule-based ratings."},{label:"System design",text:"Python processing and MongoDB storage support persistent reports, evidence, and review history."}],
  },
  {
    title: "Flat & Fork",
    demo: "https://flat-and-fork.vercel.app/",
    category: "Web apps",
    categories: ["Web apps"],
    image: { src: "/projects/flat-and-fork.jpg", alt: "Flat & Fork welcome page with a sample household task list", caption: "Interface preview" },
    art: "flat",
    description:
      "A shared-home application for meal planning, voting, kitchen duties, and rotating laundry schedules. Includes resident and cook roles, invitations, and persistent shared data.",
    tags: ["Next.js", "PostgreSQL", "Authentication"],
    github: repo("flat-and-fork"),
    details: [{label:"Shared decisions",text:"Residents suggest meals and vote; cook accounts have a separate set of responsibilities."},{label:"Scheduling",text:"Recurring washing and drying rotations support individual reassignments without replacing future turns."},{label:"Persistence",text:"Version checks protect shared household state against simultaneous edits."}],
  },
  {
    title: "AgriLens",
    demo: "https://agrilens-llm-benchmark.vercel.app/",
    category: "LLM evaluation",
    categories: ["AI & ML", "LLMs", "Data science"],
    image: { src: "/projects/agrilens.jpg", alt: "AgriLens dashboard comparing language models on crop observations", caption: "Interface preview" },
    art: "agri",
    description:
      "An interactive comparison of two local language models on 2,200 crop observations. Explore saved predictions, per-crop results, and evaluation limitations side by side.",
    tags: ["Python", "Ollama", "LLM evaluation"],
    github: repo("agrilens-llm-benchmark"),
    details: [{label:"Controlled comparison",text:"DeepSeek-R1 1.5B and Llama 3.2 3B receive the same crop records, labels, and prompt."},{label:"Exploration",text:"Browse 2,200 saved responses, compare results by crop, and export filtered observations."},{label:"Evaluation",text:"Separates exact matches, normalized matches, failures, and invalid labels instead of treating fluent answers as correct."}],
  },
  {
    title: "LungLens",
    demo: "https://lunglens-seven.vercel.app/",
    category: "Computer vision",
    categories: ["AI & ML", "Computer vision"],
    image: { src: "/projects/lunglens.jpg", alt: "LungLens scan-review interface for the research demonstration", caption: "Interface preview" },
    art: "lung",
    description:
      "Our team compared a convolutional neural network with a kernel ridge classifier on the same lung CT images. The demo lets you inspect how the neural network scores each image across three labels.",
    tags: ["PyTorch", "ONNX Runtime", "Model evaluation"],
    github: repo("lunglens"),
    details: [
      { label: "Comparison", text: "We trained both models on 657 images, used 220 for validation and held back 220 for testing." },
      { label: "Results", text: "On the test images, the kernel ridge classifier reached 85.91% accuracy and the CNN reached 76.36%." },
      { label: "Limitations", text: "Patient identifiers were unavailable, so related scans could appear in different groups. The experiment measures image classification, and performance on new patients remains unknown." },
    ],
  },
  {
    title: "TraceLens", category: "Data science", art: "trace",
    demo: "https://tracelens-sysmon-lab.vercel.app/",
    categories: ["AI & ML", "Cybersecurity", "Data science"],
    image: { src: "/projects/tracelens.jpg", alt: "TraceLens Sysmon research dashboard with model comparison and projections", caption: "Interface preview" },
    description: "A research showcase comparing LDA and autoencoders on Sysmon event embeddings. Explore how classification structure changes as 384 dimensions become 2, 10, or 50.",
    tags: ["Python", "MiniLM", "LDA", "Autoencoders"], github: repo("tracelens-sysmon-lab"),
    details: [{label:"Research question",text:"How much structure survives when event embeddings are compressed into a smaller representation?"},{label:"Interactive study",text:"Compare recorded benchmarks, inspect saved projections, and explore the original heuristic labeling rules."},{label:"Limitations",text:"Results are exploratory: full-data fitting and rule-generated labels prevent claims of independent threat-detection performance."}],
  },
  {
    title: "GameArena · Hollow House",
    category: "Web apps",
    categories: ["Web apps"],
    art: "gamearena",
    image: { src: "/projects/gamearena.jpg", alt: "Hollow House tournament arcade sign-in screen", caption: "Interface preview" },
    description: "A tournament arcade where teams compete across seven games using a shared virtual wallet. Organizers set the round timer and choose which games are open.",
    tags: ["Next.js", "Team games", "Tournament scoring"],
    github: repo("GameArena"),
    demo: "https://gamearena-hollow-house.vercel.app/login",
    details: [
      { label: "Team play", text: "Each team starts with 1,000 virtual Arena Coins and plays for the highest balance before time runs out." },
      { label: "Event controls", text: "The organizer manages team accounts, game availability and the tournament clock." },
      { label: "Testing", text: "A local load test ran 1,050 games across 50 teams and checked final balances against game results." },
    ],
  },
];
export const moreProjects = [
  {
    title: "TerraSense",
    image: { src: "/projects/terrasense.jpg", alt: "TerraSense crop-classification lab with soil and climate inputs", caption: "Interface preview" },
    demo: "https://terrasense-crop-lab.vercel.app/",
    category: "Applied ML",
    description:
      "A soil-and-climate classification lab with browser inference and comparisons of three machine-learning models. Explore dataset patterns and model limitations before drawing conclusions about crops.",
    tags: ["Python", "Scikit-learn", "Browser inference"],
    github: repo("terrasense-crop-lab"),
  },
  {
    title: "VeraGate",
    image: { src: "/projects/veragate.jpg", alt: "VeraGate introduction showing a facial landmark illustration and decision thresholds", caption: "Interface preview" },
    demo: "https://veragate-face-lab.vercel.app/",
    category: "Computer vision",
    description:
      "An interactive lab for a dual-threshold face-recognition prototype. The browser simulator explains score boundaries and enrollment steps; the OpenCV recognition pipeline runs locally.",
    tags: ["OpenCV", "LBPH", "Decision thresholds"],
    github: repo("veragate-face-lab"),
  },
  {
    title: "InboxLens",
    image: { src: "/projects/inboxlens.jpg", alt: "InboxLens SMS spam-classification interface with token explanations", caption: "Interface preview" },
    demo: "https://inboxlens-message-lab.vercel.app/",
    category: "Natural language",
    description:
      "A browser-based SMS spam classifier with token explanations and evaluation after message deduplication. Try short messages locally and inspect the evidence and limits behind a result.",
    tags: ["TF-IDF", "Naive Bayes", "JavaScript"],
    github: repo("inboxlens-message-lab"),
  },
  {
    title: "Health Predictive Analytics",
    category: "Mathematical modeling",
    description:
      "An exploratory project bringing together ODE-based heart-rate simulations and machine-learning classification. Built to study mathematical models and health-data workflows; clinical performance has not been established.",
    tags: ["Python", "SciPy", "ODE modeling"],
    github: repo(
      "Health-Predictive-Analytics-using-ODE-Modeling-Machine-Learning",
    ),
  },
  {
    title: "LeetCode Solutions",
    category: "Problem solving",
    description:
      "A collection of coding solutions organized by topic, from arrays and linked lists to trees and dynamic programming. A place to explore approaches, revisit patterns, and strengthen core problem-solving skills.",
    tags: ["Data structures", "Algorithms", "Dynamic programming"],
    github: repo("LeetCode-Solutions"),
  },
  {
    title: "Context Lab",
    image: { src: "/projects/context.jpg", alt: "Context Lab example comparing a claim about Earth with a factual answer", caption: "Interface preview" },
    demo: "https://context-lab-ashen.vercel.app/",
    category: "LLM evaluation",
    description:
      "Compare 15 recorded Qwen answers to questions about facts and supplied passages. Switch the passage from true to false to see when the model follows the text.",
    tags: ["Qwen", "Prompt evaluation"],
    github: repo("context-lab"),
  },
  {
    title: "FrameFlow",
    image: { src: "/projects/frameflow.jpg", alt: "FrameFlow camera pipeline simulator", caption: "Interface preview" },
    demo: "https://frameflow-vision-lab.vercel.app/",
    category: "Computer vision",
    description:
      "Adjust the camera rate, frame sampling and worker delay in a browser simulation. The timeline shows which frames are processed and which arrive while the worker is busy.",
    tags: ["Frame sampling", "Worker scheduling"],
    github: repo("frameflow-vision-lab"),
  },
  {
    title: "HomeLens",
    image: { src: "/projects/homelens.jpg", alt: "HomeLens housing regression dashboard", caption: "Interface preview" },
    demo: "https://homelens-housing-lab.vercel.app/",
    category: "Applied ML",
    description:
      "Explore a housing estimate trained on synthetic data. Change one feature at a time to see how it contributes to the linear regression result.",
    tags: ["Linear regression", "Feature contributions"],
    github: repo("homelens-housing-lab"),
  },
  {
    title: "TrendScope",
    image: { src: "/projects/trendscope.jpg", alt: "TrendScope historical price and trend comparison", caption: "Interface preview" },
    demo: "https://trendscope-market-lab.vercel.app/",
    category: "Data science",
    description:
      "Fit a straight-line trend to historical closing prices and test it on later dates. Explore the fictional sample or import a local CSV.",
    tags: ["Regression", "Time series", "CSV"],
    github: repo("trendscope-market-lab"),
  },
  {
    title: "MongoDB Experiments",
    category: "Database systems",
    description:
      "Explore 18 database labs covering document design, indexing, replication, sharding and vector search. Each exercise links to its implementation or recorded results.",
    tags: ["MongoDB", "Indexing", "Vector search"],
    github: repo("No_Sql_Mongodb_work"),
  },
];
export const skills = [
  {
    title: "Machine learning",
    description:
      "Working through data preparation, model inference, and evaluation, with interfaces that make predictions and their limitations easier to inspect.",
    example: { title: "RetinaBridge", href: repo("RetinaBridge") },
    items: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "OpenCV",
      "MediaPipe",
      "ONNX Runtime",
    ],
  },
  {
    title: "Web development",
    description:
      "Turning a practical workflow into a responsive application, from the first screen to shared state, authentication, and persistent data.",
    example: { title: "Flat & Fork", href: repo("flat-and-fork") },
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
      "Flask",
    ],
  },
  {
    title: "Data & tooling",
    description:
      "Organizing records, source material, and review history so an application can connect evidence with the decisions people make.",
    example: { title: "Signal Desk", href: repo("signal-desk") },
    items: ["SQL", "MySQL", "MongoDB", "Git", "Linux", "Docker"],
  },
  {
    title: "Foundations",
    description:
      "Practicing algorithms and data structures alongside the software-design fundamentals that support larger applications.",
    example: { title: "LeetCode Solutions", href: repo("LeetCode-Solutions") },
    items: [
      "Java",
      "Data structures",
      "Algorithms",
      "OOP",
      "Data analysis",
      "Figma",
    ],
  },
];
