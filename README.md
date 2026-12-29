# Model School: From Data to Deep Learning

An interactive study aid for the 12 exams of the EITCA/AI Artificial Intelligence Academy, starting with EITC/AI/GCML Google Cloud Machine Learning.

Live site: https://senrabzil.github.io/model-school/

Designed and built by Elizabeth Cecilia with the assistance of Claude.
© 2026 Elizabeth Cecilia Barnes. Licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

Independent study aid. Not affiliated with or endorsed by the European IT Certification Institute (EITCI).

## Files
- `index.html`: course home (lesson list, "What you'll learn", exam tracker)
- `about.html`: about the course and its author
- `videos.html`: the introduction film (`assets/video/`)
- `00-the-map.html`, `01-what-is-ml.html`, `02-seven-steps.html`, `03-estimators.html`, `04-watching.html`, `05a-training-at-scale.html`, `05b-serving.html`, `06a-cleaning.html`, `06b-sharing.html`, `07a-bigquery.html`, `07b-labelling.html`, `08a-sklearn.html`, `08b-keras-pytorch.html`, `09a-hub-js.html`, `09b-ios-jax.html`, `10a-automl.html`, `10b-text-translation.html`: lessons, Modules 1 to 3
- `11-image-models.html`, `12-text.html`, `13-tpus.html`, `14-responsible-ml.html`, `14b-eu-ai-act.html`, `15a-pipelines.html`, `15b-training-tools.html`: lessons, Modules 4 and 5
- `workflow.html`: the workflow dashboard. `exam-sprint.html`: Lessons 11 to 15 in short. `practice-exam.html`: the timed practice exam
- `p1-python-basics.html`, `p2-loops-functions.html`, `p3-pandas.html`, `p4a-notebooks-local.html`, `p4b-notebooks-cloud.html`: the Python refresher
- `assets/python.js`: live Python in the browser (Pyodide 0.27.7, from our own folder `assets/pyodide/`, with pandas, scikit-learn and SQLite, checked against fingerprints), plus SQL boxes that run SQLite inside it
- `assets/tfjs/`: TensorFlow.js 4.22.0, plus three small models for Lessons 9a, 9b and 10a, loaded only when needed
- Every page starts with a Content-Security-Policy: the list of places it may load code from. A new page needs the same line
- `assets/styles.css`, `assets/engine.js`: the shared look and lesson engine
- `assets/interact.js`: the hands-on widgets
- `assets/bank.js`: the exam-style questions. `assets/icons.js`: the drawn icons. `assets/crowd.js`: the park in Lesson 7a and the zoo in Lesson 2. `assets/wizards.js`: a set-up wizard
- `assets/glossary.js`: every glossary term
- `assets/mascot.js`: Gewichtje
- `assets/course.js`: course data (version, certificates, highlights, lesson list)

Progress is saved in the learner's own browser only.

## Versions
- **1.0** (16 December 2026): course home, About page, Lesson 0 (The map), Lesson 1 (What is machine learning?).
- **1.1** (16 December 2026): living mascots (Gewichtje, Wiekje, Gevelje), tips, a case file, and two play parts in Lesson 1.
- **1.2** (18 December 2026): after Check, a right answer you missed is no longer shown with a tick; each option says "You ticked it: right", "Missed" or "You ticked it: wrong", with a colour key.
- **1.3** (18 December 2026): Lesson 2, The seven steps (14 parts, four hands-on parts); clearer labels on single-answer questions; tidier sliders on phones.
- **1.4** (18 December 2026): the Python refresher, P1–P4b (live Python in the browser; P4a and P4b cover six exam topics).
- **1.5** (18 December 2026): the rest of Module 1: Lessons 3 (Estimators), 4 (Watching a model learn), 5a (Big data and distributed training) and 5b (Predictions and Deep Learning VMs). Ten more exam topics; networks that really train in the page; a Python teaching toy, minitf, that behaves like TensorFlow 1.
- **1.6** (19 December 2026): Module 2, Working with data: Lessons 6a (Cleaning and seeing data), 6b (Datasets to share), 7a (BigQuery and BigQuery ML) and 7b (Labelling data). Seven more exam topics; live pandas and SQL; mini Facets Overview and Deep Dive; draw a doodle into the Quick, Draw! formats; a query cost meter; a BigQuery ML teaching toy, minibq, that trains a real model in the page.
- **1.7** (19 December 2026): Module 3, The toolbox, first half: Lessons 8a (scikit-learn), 8b (Keras and PyTorch), 9a (TensorFlow Hub and the browser) and 9b (On the phone, and faster). Ten more exam topics; real scikit-learn and a real TensorFlow.js model training in the page; two teaching toys, minikeras and minijax; draw a bounding box into Pascal VOC; follow a photo through an iOS app's cloud back end.
- **1.8** (19 December 2026): Module 3 completed: Lessons 10a (AutoML for images and tables) and 10b (Text and translation). Six more exam topics; build AutoML's image CSV with real pandas; an AutoML Tables walk-through; the avocado trick; a translation glossary; a real BLEU meter.
- **8b pilot** (20 December 2026, not yet linked from the course home): `08b-keras-pytorch-v2.html`, the hands-on redesign of Lesson 8b (14 parts), with new shared widgets in `assets/interact.js` (match pairs, build the line, guess on a slider with − and +, flip cards). Shared changes: every 🔒 line has an "Open part N anyway" button (engine.js); 9 new glossary terms.
- **1.9 to 1.15** (21–23 December 2026): Lesson 14b, the practice exam, the workflow page, Lessons 11 to 15b, the Exam sprint and reworked Lessons 1, 2 and 8b.
- **1.16** (24 December 2026): Lesson 3 reworked (draw the line, build the recipe, build the network, unroll the boot); people instead of dots in Lesson 1's rulebook problem; sort cards take their column's size while you drag them.
- **1.17** (25 December 2026): Lesson 4 reworked (build and run a graph, a working mini TensorBoard, pictures that follow your own Python code); the lesson title stays in the top bar on every page.
- **1.18** (25 December 2026): Lesson 5a reworked (a cable against a lorry, gradients averaged for real, a wizard for the training job); groups in the zoo and the park take only the rows they need.
- **1.19** (25 December 2026): Lesson 4 shows why you look inside a model (a clinic of real curves, two models sent to work, the case of the broken model); Lesson 5a Part 5 shows a training round as a film.
- **1.20** (25 December 2026): Lesson 5b reworked (pack the model, salary day with counters and queues, a new version and the way back, a tunnel to your VM, a wizard for the GPU VM).
- **1.21** (25 December 2026): live code made safe against tampering (Python's own files on the site, fingerprints, a list of allowed sources); pages open at the top, with a "Go on with part…" button; a Reset on every interactive part; DNNClassifier linked to the glossary.
- **1.21.1** (26 December 2026): all of Python's files, packages included, are now in `assets/pyodide/`; if they can't be reached, the page says so instead of waiting.
- **1.22** (26 December 2026): the practice exam opens with a pop-up that says which exam it's for; the clock starts after it.
- **1.23** (26 December 2026): pictures drawn from your own code in 6a (meters), 8a (payments, and a third model) and 10a (photos).
- **1.24** (26 December 2026): Lesson 11 improved: a new Part 8 (guess, look per layer, scale by strength), "Today" and "In the exam" lines, an exam trap card, and clearer glossary entries.
- **1.25** (26 December 2026): green ticks and red crosses in front of answers, a pop-up behind every Live label, and Lesson 12's model now trains step by step.
- **1.26** (26 December 2026): Lesson 13 reworked with trains: a race, a ladder from megaflops to petaflops, a station full of TPUs; 12 new glossary entries.
- **1.26.1** (26 December 2026): the site no longer calls itself "free".
- **1.27** (26 December 2026): Lessons 14, 15a and 15b checked and improved: "In the exam" and "Today" lines, up-to-date facts, a warning about local SSDs, a fairer fairness example, people and drawn icons, 22 new glossary entries.
- **1.28** (26 December 2026): Lesson 9a rebuilt: a library of trained models, a really trained example with ice on turbine blades, ten customers clicking, and Keras to the browser taught backwards. TensorFlow.js now comes from the site itself (`assets/tfjs/`). Exam cards added to Lessons 14, 15a and 15b, after a check against EITCI's own material.
- **1.29** (26 December 2026): every Live label says what is live; the pop-ups of 6a Part 4 and 9a Part 6 show the code with Text, Code and Both; "Is it safe to use?" on the About page; flat books in 9a Part 3.
- **1.30** (26 December 2026): Lesson 9a: a drawn icon for every trained model, in the library, the sort and the recap.
- **1.31** (27 December 2026): the Text, Code and Both tabs are gone from the Live pop-ups.
- **1.32** (27 December 2026): Lesson 9b rebuilt, with a small card detector that really runs in the page (`assets/tfjs/card/`), a map to follow the photo, JAX's four machines, and live Python with real times.
- **1.33** (27 December 2026): Lesson 9b, a new Part 10 that explains back-propagation, vmap and pmap before the sort.
- **1.34** (27 December 2026): Lesson 10a rebuilt: find the wrong labels with a model that really trains (`assets/tfjs/shapes/`), a customer table to explore, and a race between five kinds of model.
- **1.35** (27 December 2026): Highlights on the course home, with a lightbulb on each highlighted lesson; a link to one part now opens the parts up to it; "How this was made" on the About page; this file's list of files brought up to date.
- **1.36** (27 December 2026): two more highlights: Lesson 3 Part 5 (one line against a network) and Lesson 5b Part 5 (salary day).
- **1.37** (29 December 2026): the introduction film, on its own page.
