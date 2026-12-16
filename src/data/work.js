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
    title: "CTI Dimensionality Reduction for Sysmon Events", category: "Cybersecurity", art: "trace",
    demo: "https://tracelens-sysmon-lab.vercel.app/",
    categories: ["AI & ML", "Cybersecurity", "Data science"],
    image: { src: "/projects/cti-sysmon-dimensionality-reduction.jpg", alt: "Sysmon research dashboard with model comparison and projections", caption: "Interface preview" },
    description: "Compare linear discriminant analysis (LDA) and autoencoders for cyber threat intelligence (CTI). Explore how reducing 384-dimensional Sysmon embeddings to 2, 10 or 50 dimensions affects classification.",
    tags: ["Python", "MiniLM", "LDA", "Autoencoders"], github: repo("cti-sysmon-dimensionality-reduction"),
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
    title: "Crop Classification with Naive Bayes",
    image: { src: "/projects/naive-bayes-crop-classification.jpg", alt: "crop-classification lab with soil and climate inputs", caption: "Interface preview" },
    demo: "https://terrasense-crop-lab.vercel.app/",
    category: "Applied ML",
    description:
      "Compare a Gaussian Naive Bayes classifier with two other models using the same soil and climate measurements. Change one input to see how the predicted crop changes.",
    tags: ["Python", "Scikit-learn", "Browser inference"],
    github: repo("naive-bayes-crop-classification"),
  },
  {
    title: "Dual-Threshold Face Recognition",
    image: { src: "/projects/dual-threshold-face-recognition.jpg", alt: "introduction showing a facial landmark illustration and decision thresholds", caption: "Interface preview" },
    demo: "https://veragate-face-lab.vercel.app/",
    category: "Computer vision",
    description:
      "Adjust two distance thresholds to see when an OpenCV face match is accepted, flagged for review or rejected. The browser simulates decisions from the local LBPH pipeline.",
    tags: ["OpenCV", "LBPH", "Decision thresholds"],
    github: repo("dual-threshold-face-recognition"),
  },
  {
    title: "SMS Spam Detection with TF-IDF",
    image: { src: "/projects/tfidf-sms-spam-classification.jpg", alt: "SMS spam-classification interface with token explanations", caption: "Interface preview" },
    demo: "https://inboxlens-message-lab.vercel.app/",
    category: "Natural language",
    description:
      "Inspect how individual words affect a multinomial Naive Bayes spam score. The classifier uses TF-IDF features and runs locally in the browser.",
    tags: ["TF-IDF", "Naive Bayes", "JavaScript"],
    github: repo("tfidf-sms-spam-classification"),
  },
  {
    title: "Heart Rate Recovery with ODEs",
    image: { src: "/projects/heart-rate-recovery-ode-ml.jpg", alt: "Heart rate recovery curve and simulation controls", caption: "Interface preview" },
    demo: "https://solankyyy-pulse-lab.vercel.app/",
    category: "Health Predictive Analytics",
    description:
      "Simulate heart rate during exercise and recovery with ordinary differential equations. A separate logistic regression experiment studies synthetic health records.",
    tags: ["Python", "SciPy", "ODE modeling"],
    github: repo(
      "heart-rate-recovery-ode-ml",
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
    title: "LLM Factuality and Attribution",
    image: { src: "/projects/llm-factuality-and-attribution.jpg", alt: "example comparing a claim about Earth with a factual answer", caption: "Interface preview" },
    demo: "https://context-lab-ashen.vercel.app/",
    category: "LLM evaluation",
    description:
      "Compare 15 recorded Qwen responses. When a passage contains a false claim, can the model report what it says and still answer a factual question correctly?",
    tags: ["Qwen", "Prompt evaluation"],
    github: repo("llm-factuality-and-attribution"),
  },
  {
    title: "Video Frame Sampling and Scheduling",
    image: { src: "/projects/video-frame-sampling-and-scheduling.jpg", alt: "camera pipeline simulator", caption: "Interface preview" },
    demo: "https://frameflow-vision-lab.vercel.app/",
    category: "Computer vision",
    description:
      "Simulate a camera feeding frames to a busy worker. Adjust capture rate, sampling interval and processing delay to see which frames are processed or skipped.",
    tags: ["Frame sampling", "Worker scheduling"],
    github: repo("video-frame-sampling-and-scheduling"),
  },
  {
    title: "Housing Price Regression",
    image: { src: "/projects/housing-price-regression.jpg", alt: "housing regression dashboard", caption: "Interface preview" },
    demo: "https://homelens-housing-lab.vercel.app/",
    category: "Applied ML",
    description:
      "Break a linear regression estimate into individual feature contributions. Change one input at a time on a synthetic housing dataset.",
    tags: ["Linear regression", "Feature contributions"],
    github: repo("housing-price-regression"),
  },
  {
    title: "Price Trend Analysis with OLS",
    image: { src: "/projects/ols-price-trend-analysis.jpg", alt: "historical price and trend comparison", caption: "Interface preview" },
    demo: "https://trendscope-market-lab.vercel.app/",
    category: "Data science",
    description:
      "Fit an ordinary least squares trend to historical closing prices and measure its error on later dates. Use the fictional series or import a CSV.",
    tags: ["Regression", "Time series", "CSV"],
    github: repo("ols-price-trend-analysis"),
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
