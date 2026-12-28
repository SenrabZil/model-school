/* Model School · course data shared by the course home and the lessons. */
window.MS_COURSE = {
  version: "1.36",
  updated: "27 December 2026",
  /* Highlights on the course home (v1.35): id = the lesson that gets a lightbulb, icon from icons.js. A link to #part-5 opens Parts 1 to 5. */
  highlights: [
    {id:"l10a-automl", href:"10a-automl.html#part-5", icon:"label", title:"Find the wrong labels", line:"A model trains on the page. Correct its photos and watch the score rise.", where:"Lesson 10a, Part 5"},
    {id:"l9b-ios-jax", href:"09b-ios-jax.html#part-5", icon:"bankcard", title:"Fool the detector", line:"Drag a bank card about and try to hide it from a model in your browser.", where:"Lesson 9b, Part 5"},
    {id:"l3-estimators", href:"03-estimators.html#part-5", icon:"network", title:"One line against a network", line:"Catch the fraudsters with one straight line. Then let a small network try.", where:"Lesson 3, Part 5"},
    {id:"l5b-serving", href:"05b-serving.html#part-5", icon:"server", title:"Salary day", line:"Payments pour in and the queue grows. How many servers would you rent?", where:"Lesson 5b, Part 5"},
    {id:"l7a-bigquery", href:"07a-bigquery.html#part-4", icon:"forest", title:"Count the trees", line:"Write SQL, and 1,200 little trees act out your query.", where:"Lesson 7a, Part 4"},
    {id:"l4-watching", href:"04-watching.html#part-10", icon:"stamp", title:"The case of the broken model", line:"It seems to learn, yet its guesses are nonsense. Find the fault.", where:"Lesson 4, Part 10"},
    {id:"l9a-hub-js", href:"09a-hub-js.html#part-7", icon:"globe", title:"From Python to the web", line:"Open a trained model, file by file, and see how it gets into a web page.", where:"Lesson 9a, Part 7"},
    {id:"workflow", href:"workflow.html", icon:"sliders", title:"Start from the job", line:"Nine jobs in every project. Go from the idea down to the code.", where:"Workflow dashboard"}
  ],
  groups: {
    found:{name:"Foundations", c:"var(--found)"},
    core:{name:"Core ML", c:"var(--core)"},
    deep:{name:"Deep learning", c:"var(--deep)"},
    adv:{name:"Advanced", c:"var(--adv)"}
  },
  certs: [
    {id:"GCML", code:"EITC/AI/GCML", name:"Google Cloud Machine Learning", short:"Cloud ML", g:"core", plain:"What machine learning is, the seven steps, and a tour of Google's machine-learning tools.", here:"Modules 1–5. You start here."},
    {id:"GCP", code:"EITC/CL/GCP", name:"Google Cloud Platform", short:"Cloud Platform", g:"found", plain:"The Google cloud: computing, storage and the services the other Google certificates use.", here:"A later module."},
    {id:"PPF", code:"EITC/CP/PPF", name:"Python Programming Fundamentals", short:"Python", g:"found", plain:"The Python language, which almost every certificate uses.", here:"The Python refresher in Module 0 starts you off."},
    {id:"GVAPI", code:"EITC/AI/GVAPI", name:"Google Vision API", short:"Vision API", g:"core", plain:"Asking a ready-made Google model what's in a picture.", here:"A later module."},
    {id:"TFF", code:"EITC/AI/TFF", name:"TensorFlow Fundamentals", short:"TF Fundamentals", g:"core", plain:"The basics of TensorFlow, Google's machine-learning library.", here:"A later module."},
    {id:"MLP", code:"EITC/AI/MLP", name:"Machine Learning with Python", short:"ML with Python", g:"core", plain:"The classic machine-learning methods, written in Python.", here:"A later module."},
    {id:"DLTF", code:"EITC/AI/DLTF", name:"Deep Learning with TensorFlow", short:"DL · TensorFlow", g:"deep", plain:"Neural networks built with TensorFlow.", here:"The deep-learning module, TensorFlow tab."},
    {id:"DLPTFK", code:"EITC/AI/DLPTFK", name:"Deep Learning with Python, TensorFlow and Keras", short:"DL · Keras", g:"deep", plain:"Neural networks built with Keras, the friendlier layer on top of TensorFlow.", here:"The deep-learning module, Keras tab."},
    {id:"DLPP", code:"EITC/AI/DLPP", name:"Deep Learning with Python and PyTorch", short:"DL · PyTorch", g:"deep", plain:"Neural networks built with PyTorch, the other big library.", here:"The deep-learning module, PyTorch tab."},
    {id:"ADL", code:"EITC/AI/ADL", name:"Advanced Deep Learning", short:"Adv. Deep Learning", g:"adv", plain:"Newer and deeper neural-network methods.", here:"The advanced module."},
    {id:"ARL", code:"EITC/AI/ARL", name:"Advanced Reinforcement Learning", short:"Adv. Reinforcement", g:"adv", plain:"Models that learn by trial and error, from rewards.", here:"The advanced module."},
    {id:"TFQML", code:"EITC/AI/TFQML", name:"TensorFlow Quantum Machine Learning", short:"TF Quantum ML", g:"adv", plain:"Machine learning on quantum computers, with TensorFlow.", here:"The advanced module."}
  ],
  /* The exam sprint's question sets, so the practice exam can link to the right part, or to the full lesson once it exists (4th value). */
  sprint: [["sprint-a","Inside image models",1,"l11-image-models"],["sprint-b","Machine learning on text",3,"l12-text"],["sprint-c","TPUs",5,"l13-tpus"],["sprint-d","Responsible machine learning",7,"l14-responsible"],["sprint-e","Kubeflow and Pipelines",9,"l15a-pipelines"],["sprint-f","Built-in algorithms and Optimizer",11,"l15b-training-tools"],["sprint-g","Containers and disks",13,"l15b-training-tools"]],
  /* Lessons: href null = coming soon. id must match the lesson page's MS.lesson({id}). */
  modules: [
    {num:"Module 0", name:"Start here", c:"var(--found)", lessons:[
      {id:"l0-map", num:"0", title:"The map", sub:"The 12 certificates, how the exam works, your tracker", mins:10, href:"00-the-map.html"},
      {id:"p1-basics", num:"P1", title:"Python refresher: variables, lists and dictionaries", sub:"Live Python in your browser", mins:20, href:"p1-python-basics.html"},
      {id:"p2-loops", num:"P2", title:"Python refresher: loops and functions", sub:"Write a tiny fraud checker", mins:20, href:"p2-loops-functions.html"},
      {id:"p3-pandas", num:"P3", title:"Python refresher: pandas basics", sub:"Tables, filters and groupby", mins:20, href:"p3-pandas.html"},
      {id:"p4a-local", num:"P4a", title:"Notebooks on your computer: Jupyter and package managers", sub:"Exam topics: Jupyter; choosing a Python package manager", mins:20, href:"p4a-notebooks-local.html"},
      {id:"p4b-cloud", num:"P4b", title:"Notebooks in the cloud: Colab, Kaggle and Datalab", sub:"Exam topics: Kaggle Kernels; Colab; upgrading Colab; Datalab", mins:22, href:"p4b-notebooks-cloud.html"}
    ]},
    {num:"Module 1", name:"First steps", c:"var(--core)", lessons:[
      {id:"l1-what-is-ml", num:"1", title:"What is machine learning?", sub:"Write a rule and meet the fraudster, be the model, training vs prediction, Google's toolbox", mins:25, href:"01-what-is-ml.html"},
      {id:"l2-seven-steps", num:"2", title:"The seven steps", sub:"Drawn glasses that shuffle and split, a little zoo, a clinic for sick projects, tuning the learning rate", mins:27, href:"02-seven-steps.html"},
      {id:"l3-estimators", num:"3", title:"Estimators: a model is a function with weights", sub:"Draw the line, build the layers, unroll a boot", mins:27, href:"03-estimators.html"},
      {id:"l4-watching", num:"4", title:"Watching a model learn", sub:"Build a graph, train in a live mini TensorBoard, solve the case of the broken model", mins:35, href:"04-watching.html"},
      {id:"l5a-training", num:"5a", title:"Big data and distributed training", sub:"Race a cable against a lorry, share the training, send a job", mins:28, href:"05a-training-at-scale.html"},
      {id:"l5b-serving", num:"5b", title:"Predictions and Deep Learning VMs", sub:"Pack a model, survive salary day, build a GPU VM", mins:28, href:"05b-serving.html"}
    ]},
    {num:"Module 2", name:"Working with data", c:"var(--found)", lessons:[
      {id:"l6a-cleaning", num:"6a", title:"Cleaning and seeing data", sub:"Wrangle with pandas, see with Facets Overview and Deep Dive", mins:24, href:"06a-cleaning.html"},
      {id:"l6b-sharing", num:"6b", title:"Datasets to share", sub:"Quick, Draw! and its formats, a data project on Kaggle", mins:20, href:"06b-sharing.html"},
      {id:"l7a-bigquery", num:"7a", title:"BigQuery and BigQuery ML", sub:"Public datasets, a park that acts out your SQL, what a query costs, machine learning in SQL", mins:22, href:"07a-bigquery.html"},
      {id:"l7b-labelling", num:"7b", title:"Labelling data", sub:"Human labellers, label sets, good instructions, majority votes", mins:16, href:"07b-labelling.html"}
    ]},
    {num:"Module 3", name:"The toolbox", c:"var(--core)", lessons:[
      {id:"l8a-sklearn", num:"8a", title:"scikit-learn", sub:"Try three models in a few lines, then ship the winner to ML Engine", mins:26, href:"08a-sklearn.html"},
      {id:"l8b-keras-pytorch", num:"8b", title:"Keras and PyTorch", sub:"Stack, compile and train a network by hand; scale it up; the same network in PyTorch", mins:30, href:"08b-keras-pytorch.html"},
      {id:"l9a-hub-js", num:"9a", title:"TensorFlow Hub and the browser", sub:"A library of trained models, ice on the blades, ten customers clicking, and Keras to the web", mins:28, href:"09a-hub-js.html"},
      {id:"l9b-ios-jax", num:"9b", title:"On the phone, and faster", sub:"Try to fool a live detector, follow the photo to an iPhone app, JAX's four machines, and how a model learns from its mistake", mins:35, href:"09b-ios-jax.html"},
      {id:"l10a-automl", num:"10a", title:"AutoML for images and tables", sub:"Three doors, from films to training data, find the wrong labels, and a race between five kinds of model", mins:38, href:"10a-automl.html"},
      {id:"l10b-text-translation", num:"10b", title:"Text and translation", sub:"The avocado trick, a translation glossary, and a real BLEU meter", mins:24, href:"10b-text-translation.html"}
    ]},
    {num:"Module 4", name:"Going deeper", c:"var(--deep)", lessons:[
      {id:"l11-image-models", num:"11", title:"Inside image models", sub:"Slide a real filter, grow a picture from noise, walk through an atlas, fool a network", mins:30, href:"11-image-models.html"},
      {id:"l12-text", num:"12", title:"Machine learning on text", sub:"Be the encoder, train a real message sorter in your browser, watch a text appear letter by letter", mins:28, href:"12-text.html"},
      {id:"l13-tpus", num:"13", title:"TPUs: chips made for machine learning", sub:"Race a train against a sports car, pack numbers into 8 bits, build a station full of TPUs", mins:32, href:"13-tpus.html"},
      {id:"l14-responsible", num:"14", title:"Responsible machine learning", sub:"Hide one customer in the crowd, ask \"what if?\", find out why a loan was refused", mins:34, href:"14-responsible-ml.html"},
      {id:"l14b-ai-act", num:"14b", title:"The EU AI Act", sub:"Beyond the exam: risk tiers, who does what, the dates and who checks", mins:30, href:"14b-eu-ai-act.html"}
    ]},
    {num:"Module 5", name:"Notebook to production", c:"var(--adv)", lessons:[
      {id:"l15a-pipelines", num:"15a", title:"Pipelines: from one laptop to production", sub:"Pack a container, run the harbour, build a pipeline that stops a bad model, read its dashboard", mins:30, href:"15a-pipelines.html"},
      {id:"l15b-training-tools", num:"15b", title:"Training tools and storage", sub:"Built-in algorithms, beat the Optimizer, write a Dockerfile, race the disks", mins:35, href:"15b-training-tools.html"},
      {id:"sprint", num:"⚡", title:"Exam sprint: Lessons 11 to 15 in short", sub:"Image models, text, TPUs, responsible ML and pipelines: the facts, 60 practice questions and the traps", mins:90, href:"exam-sprint.html"},
      {id:"exam", num:"✎", title:"Timed practice exam: 15 questions, 30 minutes", sub:"A new mix each time, marked like the real exam", mins:30, href:"practice-exam.html"}
    ]}
  ]
};
