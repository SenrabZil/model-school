/* Model School · the shared question bank: every exam-style question, by lesson.
   One copy only: the lessons' "Exam practice" parts and the timed practice exam both read from here.
   The "sprint-a" to "sprint-g" sets belong to exam-sprint.html.
   Lesson 14b (Beyond the exam) and the P1-P3 skills checks keep their own questions, so they stay out of the exam. */
(function(){
"use strict";
const Y = (t,e) => ({t, ok:true, e}), N = (t,e) => ({t, ok:false, e});
window.MS_BANK = {

/* p4a-notebooks-local.html */
"p4a-local": [
  {q:"Which are true about Jupyter?", options:[Y("It's built on the IPython project.","Yes."),Y("Besides Python, it supports shell commands, magics and plugins.","Yes."),Y("Run locally, you usually reach it at localhost:8888.","Yes, port 8888."),N("It only runs in Google's cloud.","It runs on your own computer too; Colab and Kaggle are cloud versions.")]},
  {q:"Which keys do what in a Jupyter notebook?", options:[Y("Ctrl-Enter runs the current cell.","And stays on it."),Y("Shift-Enter runs the cell and moves to the next, making one if there's none.","Yes."),Y("Alt-Enter runs the cell and inserts a new cell below it.","Yes."),N("Shift-Tab deletes the current cell.","Shift-Tab shows a function's docstring.")]},
  {q:"A cell shows [*] on its left. What does that mean?", options:[Y("The cell is still running.","Yes. Afterwards a number shows the run order."),N("The cell has an error.","Errors show in the output, not as [*]."),N("The cell is a Markdown cell.","Markdown cells have no brackets."),N("The cell has never been run.","Then the brackets are empty.")]},
  {q:"Which are true about Markdown cells?", options:[Y("They hold formatted text: headings, lists, links.","Yes."),Y("They're used to explain and document the code.","Yes."),N("They run Python faster.","They don't run Python at all."),N("They can only hold one line.","They can hold as much text as you like.")]},
  {q:"Which are true?", options:[Y("%%time at the top of a cell shows how long it took.","Yes."),Y("A line starting with ! runs a shell command.","Yes."),Y("TensorBoard started from a %%bash cell blocks the notebook until you interrupt the kernel.","Yes: see the Exam trap card."),N("The last line of a cell is never shown.","It's shown as output, unless it's stored in a variable.")]},
  {q:"Which are true about pip?", options:[Y("It's Python's package manager and comes with Python.","Yes."),Y("It installs a package together with the packages it depends on.","Yes."),Y("pip install -r requirements.txt installs a project's listed packages.","Yes."),N("It can only install packages from Anaconda.","It installs from the Python Package Index.")]},
  {q:"Why use virtualenv or Anaconda environments?", options:[Y("To keep groups of packages isolated from each other.","Yes."),Y("To use different versions of a library in different projects.","Yes."),N("Because pip doesn't work without them.","pip works on its own."),N("To make Python run on a GPU.","That's a different matter entirely.")]},
  {q:"Which are true about Anaconda?", options:[Y("It's a Python distribution with many data-science libraries preinstalled.","Yes."),Y("It has its own package manager, conda.","Yes."),Y("You can still use pip inside it.","Yes, for anything conda doesn't have."),N("It was made by Google.","By Continuum Analytics, now Anaconda, Inc.")]},
  {q:"What does pyenv do?", options:[Y("It sits on top of virtualenv and Anaconda and controls which environment is used.","Yes."),Y("It can switch between Python 2 and Python 3.","Yes."),Y("It can set a default environment for a folder.","Yes, switching automatically when you go into it."),N("It replaces pip as the package installer.","pip still installs; pyenv chooses environments.")]}
],

/* p4b-notebooks-cloud.html */
"p4b-cloud": [
  {q:"How are Kaggle Kernels different from Jupyter on your own computer?", options:[Y("They run in the browser on Kaggle's cloud servers.","Yes."),Y("No Python set-up or library installs are needed.","Yes."),N("They only work offline.","They need the internet."),N("They can't use pandas.","The example uses pandas.")]},
  {q:"How do Kaggle Kernels handle large datasets?", options:[Y("The chosen dataset is preloaded in the kernel.","Yes."),Y("So big files don't have to travel over the network.","Yes."),N("You must upload the dataset from your laptop first.","No: it's already there."),N("Datasets are limited to 1,000 rows.","The fashion example has 60,000.")]},
  {q:"Which are true about the fashion dataset in the example?", options:[Y("60,000 samples in 10 categories.","Yes."),Y("Each 28 × 28 image is flattened into 784 columns.","Yes: 28 × 28 = 784."),Y("The images are greyscale.","Yes."),N("The images are in full colour, 784 × 784.","Greyscale, 28 × 28.")]},
  {q:"Which are advantages of Colab?", options:[Y("No setup: libraries are preinstalled.","Yes."),Y("Work is saved to Google Drive and can be shared, with comments.","Yes."),Y("Revision history lets you go back to an earlier version.","Yes."),N("It needs a paid account for any GPU.","A free GPU is available, without a credit card.")]},
  {q:"What does Colab's left-hand menu offer?", options:[Y("A table of contents built from your headings.","Yes."),Y("Code snippets, each linked to a notebook to try.","Yes."),Y("A file browser.","Yes."),N("A list of other users' notebooks.","No such thing.")]},
  {q:"Which hardware can you choose in Colab?", options:[Y("A GPU.","Runtime → Change runtime type."),Y("A TPU.","Google's own machine-learning chip."),N("Only the CPU: accelerators need Google Cloud.","Colab offers GPUs and TPUs itself."),N("A quantum processor.","Not in Colab.")]},
  {q:"How do you give Colab more power in the example?", options:[Y("Create a Deep Learning VM and connect Colab to it.","Yes."),Y("Use port forwarding so the VM's Jupyter server looks local.","Yes."),Y("Choose \"Connect to a local runtime\" in Colab.","Yes."),N("Upload your model to Kaggle.","Not part of it.")]},
  {q:"Where is the port-forwarding command run?", options:[Y("In the local terminal on your own computer.","Yes."),N("In Cloud Shell.","The material says explicitly: not Cloud Shell."),N("In a Colab cell.","No."),N("In the Deep Learning VM's own terminal.","No: on your own computer.")]},
  {q:"Which are true about the example VM, \"colab-box\"?", options:[Y("It's created from the Cloud Marketplace as a Deep Learning VM.","Yes."),Y("It has 16 CPUs and 60 GB of memory.","Yes."),Y("It has two V100 GPUs.","Yes."),N("It's a TPU pod.","It uses GPUs.")]},
  {q:"Which are true about Datalab?", options:[Y("It's built on Jupyter and runs on a virtual machine in Google Cloud.","Yes."),Y("It signs in to BigQuery easily and supports SQL.","Yes."),Y("It's installed with gcloud components install datalab.","Yes."),N("It runs only on your own laptop.","It runs in the cloud.")]},
  {q:"Your Datalab notebook needs data from another Google Cloud project. What do you do?", options:[Y("Give the notebook's service account access to that project.","Yes."),N("Give your own user account access.","The notebook runs as a service account."),N("Copy the data to your laptop first.","That defeats the point."),N("Nothing: Datalab can read every project.","Only its own project, by default.")]},
  {q:"Which are true?", options:[Y("Datalab's VM shuts down after 30 minutes without use, by default.","Yes."),Y("That timeout can be changed or switched off.","Yes, in Settings."),Y("A %%bq cell sends SQL to BigQuery.","Yes."),N("Datalab is Google's newest notebook today.","It's retired; its successor is Vertex AI Workbench, now part of Gemini Enterprise Agent Platform.")]}
],

/* 01-what-is-ml.html */
"l1-what-is-ml": [
  {q:"Which of these match how the course material defines machine learning?", options:[
    Y("Using data to answer questions","Yes. That's the short definition."),
    Y("A process with two parts: training, then prediction","Yes. Training builds the model, and prediction uses it."),
    N("Writing every decision rule by hand","That's the rulebook approach machine learning replaces."),
    N("A model that can't be improved once it's in use","The opposite. As more data comes in, you can train a better model and deploy the new version.")]},
  {q:"A trained Grachtenbank model scores a payment it has never seen. Which words describe this step?", options:[
    Y("Prediction","Yes. It's answering a question about a new case."),
    Y("Inference","Yes. Inference is another name for prediction, and the exam uses both."),
    N("Training","Training changes the weights. Here they stay as they are."),
    N("Evaluation","Evaluation measures the model on held-back data where the answers are known. This payment has no answer yet."),
    N("Hyperparameter tuning","Tuning adjusts the model's settings before or between training runs, not while it scores a payment.")]},
  {q:"The material lists places where machine learning is already at work. Which are among them?", after:"Four out of five ticked. \"Tick all that apply\" sometimes means most of them.", options:[
    Y("Tagging objects in photos","One of the examples given."),
    Y("Recommending what to watch next","One of the examples given."),
    Y("Understanding a search query and personalising the results","Yes. Google Search is the prime example, with several ML systems inside."),
    Y("Detecting fraud","Yes. Fraud detection is listed among the applications."),
    N("Adding VAT at a fixed rate to an invoice","That's a fixed rule. There's nothing to learn.")]},
  {q:"Why does the material say we need machine learning now?", options:[
    Y("People, phones and devices create more data than people can analyse by hand.","Yes. The sheer volume of data is the first reason given."),
    Y("Hand-written rules can't keep up when the situation keeps shifting.","Yes. Systems that learn from data can adapt. Rules can't."),
    Y("The tools have become much easier to use.","Yes. The material says machine learning is easier than ever: the tooling has improved a lot, and all you need is data, developers and a willingness to explore."),
    N("Machine learning no longer needs data.","The opposite. Data is the key to the whole process.")]},
  {q:"Which of these are supervised learning?", options:[
    Y("Forecasting demand from past hours where the real demand is known","Known answers (labels) make it supervised. It's regression."),
    Y("Learning from payments marked fine or suspicious","Labelled examples again. It's classification."),
    N("Grouping customers by usage pattern with no groups given","No labels, so it's unsupervised."),
    N("A battery learning when to charge, rewarded for saving money","Rewards, not labels, so it's reinforcement learning.")]},
  {q:"Which of these are among Google's seven steps of machine learning?", options:[
    Y("Gather data","Step 1."),
    Y("Evaluate","Step 5."),
    Y("Tune hyperparameters","Step 6."),
    Y("Predict","Step 7."),
    N("Monitor the model in production","Real work, and it appears in one of the material's other lists, but it's not one of Google's seven. (See the Exam trap card.)"),
    N("Define the business case","Sensible, but not one of Google's seven.")]},
  {q:"Why is evaluation done on separate data, not on the training data?", options:[
    Y("The model has already adjusted itself to the training data, so testing on it makes the model look better than it is.","Yes. The material calls using training data for evaluation a mistake."),
    Y("It shows how the model is likely to do on data it hasn't seen.","Yes. That's the whole point of evaluating."),
    N("The evaluation data is used to update the weights.","No. Evaluation data never updates the model. It's only for measuring."),
    N("It saves storage space.","Nothing to do with storage.")]},
  {q:"According to the overview, what did Cloud ML Engine offer?", options:[
    Y("Training jobs that run for hours across many machines","Yes, for bigger workloads."),
    Y("GPUs attached to those machines","Yes, if you need them."),
    Y("A prediction service that scales automatically","Yes. It grows and shrinks with demand."),
    Y("Serving scikit-learn and XGBoost models, not only TensorFlow","Yes. The overview names both. (Today: Gemini Enterprise Agent Platform, formerly Vertex AI.)"),
    N("Only ready-made models that you can't change","That's the ready-made APIs. ML Engine runs your own models.")]},
  {q:"Which are true of Google's ready-made machine-learning APIs?", options:[
    Y("They need very little set-up.","Yes. You call them and get an answer."),
    Y("You can customise them only a little.","Yes. That's the trade-off the overview points out."),
    Y("Examples include image recognition and speech-to-text.","Both are named in the overview."),
    N("You must train them on your own data first.","No. They're already trained. Training on your own data is what AutoML is for.")]},
  {q:"Which are features of Colab?", options:[
    Y("It runs Python notebooks in the browser, with nothing to install.","Yes."),
    Y("It saves your work to Google Drive.","Yes, even though the material credits this to \"Google Cloud Machine Learning\". (See the Exam trap card.)"),
    Y("You can share notebooks and add comments.","Yes, much like a Google Doc."),
    N("It needs Jupyter installed on your own computer first.","No. It runs in Google's cloud. That's the point."),
    N("It's the same product as Cloud ML Engine.","No. Colab is a notebook. ML Engine runs training jobs and serves predictions.")]}
],

/* 02-seven-steps.html */
"l2-seven-steps": [
  {q:"The exam material names a first step of machine learning. Which of these does it give as the first step?", options:[
    Y("Gather data","That's step 1 in Google's video."),
    Y("Define the problem (and gather the data)","That's how the topic summary and a model answer put it. The material gives both, so both are right."),
    N("Train the model","Training comes after the data is gathered and prepared and a model is chosen."),
    N("Deploy the model","Deployment comes at the very end.")]},
  {q:"In Google's wine-or-beer example, which are the features?", options:[
    Y("Colour","Measured with a spectrometer."),
    Y("Alcohol content","Measured with a hydrometer."),
    N("Whether it's wine or beer","That's the label: the answer the model learns to predict."),
    N("The type of glass","Not used. It says nothing about the drink.")]},
  {q:"What happens to the data in the \"prepare\" step of the wine-or-beer example?", options:[
    Y("It's shuffled, so the order can't affect learning.","Yes. Randomise the order."),
    Y("It's visualised, to spot relationships and imbalances.","Yes. Look before you train."),
    Y("It's split, with most for training and the rest for evaluation.","Yes."),
    N("The model's weights are adjusted.","That's step 4, training.")]},
  {q:"Which statements about training are true?", options:[
    Y("It starts from random values for the model's weights.","Yes, then improves."),
    Y("Each round of guessing, comparing and adjusting is called a training step.","Yes."),
    Y("The model compares its predictions with the labels and adjusts its weights.","Yes, that's how it improves."),
    N("Training uses the evaluation data.","No. Evaluation data is kept apart, so the score stays honest.")]},
  {q:"Which of these are hyperparameters?", options:[
    Y("The learning rate","Set by you before training."),
    Y("The number of training steps","Set by you before training."),
    N("The weights the model learns","Those are learned from the data, not set beforehand."),
    N("The labels in the data","Labels are the answers in the data, not settings.")]},
  {q:"Why do you evaluate a model on data it wasn't trained on?", options:[
    Y("To see how well it will do on new, unseen data.","Yes. That's what you'll use it for."),
    Y("Because testing on the training data makes the model look better than it is.","Yes. It has already adjusted to that data."),
    N("To give the model more examples to learn from.","Evaluation data is never learned from."),
    N("To make training faster.","Evaluation doesn't affect training speed.")]},
  {q:"Which of these are among Google's seven steps, as named in the video?", options:[
    Y("Choose a model","Step 3."),
    Y("Tune hyperparameters","Step 6."),
    Y("Prediction (inference)","Step 7."),
    N("Deploy and monitor","That's in the topic summary's list, not the video's seven."),
    N("Feature engineering","That's in the overview's other list, not the video's seven.")]},
  {q:"In the zoo example, the labels are numbered 1 to 7. What is done about it?", options:[
    Y("One is subtracted from each label, so they run 0 to 6.","Yes. A simple preparation step."),
    N("The labels are left as they are.","The model expects classes numbered from 0."),
    N("The 7th class is removed.","No class is removed. All 7 stay."),
    N("One is added to each label.","Wrong direction: they'd run 2 to 8.")]},
  {q:"Which statements about the zoo model are true?", options:[
    Y("It's a linear classifier with 7 classes.","Yes."),
    Y("All 17 columns are set up as numeric feature columns.","That's the material's figure."),
    Y("It scores about 90% on the evaluation data.","Yes."),
    N("The 90% is very reliable because the dataset is large.","The opposite: only 40 evaluation rows, so the material warns it isn't reliable.")]},
  {q:"What changes when the zoo model switches to a deep neural network?", options:[
    Y("Hidden units are added, for example three layers of 30, 20 and 10.","Yes."),
    Y("The feature columns are wrapped in an indicator column.","Yes, so the network can use them."),
    N("The whole dataset has to be collected again.","No. The same data is used."),
    Y("Little else in the code changes.","Yes. The material stresses how easy the switch is.")]}
],

/* 03-estimators.html */
"l3-estimators": [
  {q:"Which are true about estimators?", options:[Y("They wrap training, evaluation and prediction.","One interface for all three."),Y("They provide the training loop, so you don't write it.","You call train."),N("You must write the maths of the model yourself.","Canned estimators come ready-made."),Y("They let beginners build models without deep maths.","That's their purpose.")]},
  {q:"What is a feature column?", options:[Y("A description of the data going into the model.","It tells the model what each input is."),N("The column that holds the labels.","The label is what you predict; it's not a feature column."),N("A column of weights inside the model.","Weights are learned, not described by you."),N("A chart in TensorBoard.","No.")]},
  {q:"What does the input function do?", options:[Y("It feeds the data to the model.","It connects the raw data to the estimator."),Y("It uses the same feature names as the feature columns.","That's how data and columns are matched."),N("It chooses the number of classes.","That's a setting on the estimator."),N("It evaluates the model.","That's evaluate.")]},
  {q:"In the material's iris example, which are true?", options:[Y("The model is a LinearClassifier.","Yes."),Y("It predicts one of 3 species.","Yes."),Y("It reaches about 96.6% accuracy.","Yes."),N("It uses images of flowers.","It uses four measurements, not pictures.")]},
  {q:"Compared with a linear model, a deep neural network usually…", options:[Y("takes longer to train.","Yes."),Y("is larger.","Yes."),Y("is harder to interpret.","Yes."),N("needs completely different code for training and evaluation.","Training and evaluation stay the same; only the model line changes.")]},
  {q:"What does hidden_units=[10, 10] mean?", options:[Y("Two hidden layers.","One number per layer."),Y("Ten nodes in each of them.","Yes."),N("Ten training steps.","Steps are set when you train."),N("Ten classes to predict.","That's n_classes.")]},
  {q:"Which can you also set on a DNNClassifier?", options:[Y("The optimizer.","Yes."),Y("The activation function.","Yes."),Y("The dropout rate.","Yes."),N("The number of TPUs in the room.","Not a model setting.")]},
  {q:"Which are true about Fashion-MNIST?", options:[Y("It has 10 categories of clothing and accessories.","Yes."),Y("Its pictures are 28 × 28 pixels.","Yes."),N("Its pictures are handwritten digits.","That's the original MNIST."),Y("It's harder to classify than handwritten digits.","Clothes are grainier.")]},
  {q:"In the material's fashion example, which are true?", options:[Y("Each picture is flattened to 784 values in a feature column called pixels.","Yes."),Y("The linear classifier reaches accuracy in the low 80s or lower.","Yes."),N("The linear classifier reaches 99%.","Low 80s, or lower."),Y("Switching to a DNN is a one-line change.","Yes.")]},
  {q:"To predict a few pictures one by one, in order, the material uses…", options:[Y("a batch size of 1.","Yes."),Y("1 epoch.","Yes."),Y("shuffle set to False.","Yes."),N("shuffle set to True.","Shuffling would mix up the order of the answers.")]}
],

/* 04-watching.html */
"l4-watching": [
  {q:"Which are true about TensorBoard?", options:[Y("It visualises a model's structure.","The Graphs tab."),Y("It plots metrics such as loss and accuracy over training.","The Scalars tab."),N("It trains the model faster.","It shows; it doesn't train."),Y("It helps you debug.","You can see what's connected and how training is going.")]},
  {q:"In TensorBoard's graph view, you can…", options:[Y("zoom and pan.","Yes."),Y("expand a block to see what's inside.","Yes."),N("change the training data.","It only shows."),Y("read the names you gave operations.","Yes.")]},
  {q:"Which can TensorBoard show besides scalars and graphs?", options:[Y("Histograms and distributions.","Yes."),Y("Embeddings.","Yes."),Y("Images, audio and text.","Yes."),N("Your cloud bill.","No.")]},
  {q:"Why name the operations in your graph?", options:[Y("The graph becomes much easier to read in TensorBoard.","Yes."),Y("It helps debugging: you can see which part is which.","Yes."),N("Named operations run faster.","Names don't change speed."),N("TensorFlow refuses to run unnamed operations.","Names are optional.")]},
  {q:"In TensorFlow 1's graph mode, what does Python's print(c) show for a node c?", options:[Y("A description of the operation.","Yes."),Y("Its shape, if known.","Yes."),N("The value flowing through c.","For that you need a session, or tf.Print."),N("An error.","It prints a description.")]},
  {q:"Which are true about tf.Print?", options:[Y("Its output must be used by a later node, or it won't run.","A dangling print never runs."),Y("It can print several nodes at once, given as a list.","The second argument."),Y("It can put a message in front of the values.","The third argument."),N("It runs once, while the graph is built.","That's Python's print; tf.Print runs as data flows.")]},
  {q:"Why use tf.Print in an input function?", options:[Y("To see the data going into training.","Yes."),Y("Because it's part of the data pipeline, so it prints as the data flows.","Yes."),N("Because it makes the input function faster.","Printing never speeds things up."),Y("But limit how much it prints, or the logs grow huge.","Yes.")]},
  {q:"What does eager mode change?", options:[Y("Operations run immediately.","Yes."),Y("You don't need a session to see results.","Yes."),N("You can no longer build models.","You can; the material says nothing is lost."),Y("Debugging becomes easier.","Yes.")]},
  {q:"Why could the TensorFlow graph be frustrating?", options:[Y("Everything is part of the graph, including the numbers.","Yes."),Y("It felt as if the code had to be perfect before you could run it.","Yes."),N("The graph can't hold more than ten operations.","No such limit."),N("The graph only works on TPUs.","It works on CPUs and GPUs too.")]},
  {q:"Which are true, according to the material?", options:[Y("Eager mode suits a trial-and-error way of working.","Yes."),Y("Multiplying two numbers in eager mode prints the answer straight away.","Yes."),Y("Eager mode doesn't sacrifice features.","That's the material's claim."),N("Eager mode needs a session for every operation.","No session at all.")]}
],

/* 05a-training-at-scale.html */
"l5a-training": [
  {q:"Why move training to the cloud when data is big?", options:[Y("The data may not fit on your own machine.","Yes."),Y("Your own machine stays free for other work.","Yes."),Y("Many machines can read the data in parallel.","Yes."),N("Because the cloud doesn't need any data.","It needs the data in Cloud Storage.")]},
  {q:"What does \"decoupling compute and storage\" mean?", options:[Y("The data and the machines are handled separately.","Yes."),Y("Machines can be added or removed without moving the data.","Yes."),N("The data is deleted after training.","No."),N("Compute and storage must be on the same disk.","The opposite.")]},
  {q:"Which are true about getting data into Google Cloud?", options:[Y("gsutil suits small and medium datasets.","Yes."),Y("gsutil can run transfers in parallel.","Yes."),Y("The Transfer Appliance is a physical device shipped to your data centre.","Yes."),N("The Transfer Appliance sends data by satellite.","It travels by courier.")]},
  {q:"According to the material, the Transfer Appliance can capture a petabyte in about…", options:[Y("25 hours.","That's the material's figure."),N("25 minutes.","Far too fast."),N("25 days.","Not the material's figure."),N("25 years.","That's closer to a 10 Mbps network.")]},
  {q:"What do you need to submit a distributed training job to Cloud ML Engine?", options:[Y("Your code as a Python package, including an __init__.py file.","Yes."),Y("A config file saying which machines to use.","Yes."),Y("A Cloud Storage folder for the output.","Yes."),N("Your own cluster of VMs, already configured.","The service provides the machines.")]},
  {q:"When you submit the job with gcloud, you give…", options:[Y("a unique job name.","Yes."),Y("the package path and the module name.","Yes."),Y("a region, ideally where your data is.","Yes."),N("your laptop's IP address.","Not needed.")]},
  {q:"Which are true about data parallelism?", options:[Y("Each worker trains on a different part of the data.","Yes."),Y("The workers' gradients are averaged to update the model.","Yes."),N("Each worker holds a different part of the model.","That's model parallelism."),Y("It speeds up training.","Yes.")]},
  {q:"Where do you follow a running training job, and what happens at the end?", options:[Y("In the Cloud Console under ML Engine → Jobs, with a timer and logs.","Yes."),Y("The trained model is exported to the Cloud Storage folder you chose.","Yes."),N("The model is emailed to you.","No."),Y("The machines are shut down when training is complete.","Yes.")]}
],

/* 05b-serving.html */
"l5b-serving": [
  {q:"Which are true about Cloud ML Engine's prediction service?", options:[Y("It turns an exported model into a prediction endpoint.","Yes."),Y("It scales automatically with demand.","Yes."),Y("You pay for compute mainly when it's needed.","Yes."),N("You must set up and secure the servers yourself.","The service does that.")]},
  {q:"What does export_savedmodel produce?", options:[Y("A file saved_model.pb with the model's structure.","Yes."),Y("A variables folder with the trained weights.","Yes."),N("A spreadsheet of predictions.","No."),N("A new, untrained model.","It's a snapshot of the trained one.")]},
  {q:"Which are true about serving an exported model?", options:[Y("TensorFlow Serving is one option, available on GitHub.","Yes."),Y("Cloud ML Engine's prediction service is another.","Yes."),Y("The two use very similar file formats.","Yes."),N("Only TPUs can serve predictions.","CPUs serve predictions too.")]},
  {q:"In Cloud ML Engine, how do model and version relate?", options:[Y("A model is a wrapper for its versions.","Yes."),Y("A version points to a Cloud Storage folder with exported files.","Yes."),N("You create the version before the model.","Model first."),Y("Each new export can become a new version.","Yes.")]},
  {q:"Which are true about Deep Learning VM Images?", options:[Y("They come with frameworks such as TensorFlow and PyTorch preinstalled.","Yes."),Y("They support GPUs and Cloud TPUs.","Yes."),Y("You can create them from the Marketplace or with gcloud.","Yes."),N("Their hardware can't be changed after creation.","You can add memory, disk or GPUs.")]},
  {q:"After creating a Deep Learning VM, how do you reach JupyterLab?", options:[Y("SSH in with a command that forwards a port.","Yes."),Y("Open localhost:8080 in your own browser.","Yes."),N("Open localhost:8888.","That's Jupyter on your own computer."),N("JupyterLab isn't available on these VMs.","It's there, waiting.")]},
  {q:"What extra do you consider for a GPU-powered Deep Learning VM?", options:[Y("Which GPU model, and which zones have it.","Yes."),Y("Enough GPU quota in that zone, or a request for more.","Yes."),Y("Metadata that installs the GPU drivers.","Yes."),N("Turning off the CPU.","Every VM needs its CPU.")]},
  {q:"Why set the maintenance policy to Terminate on a GPU VM?", options:[Y("GPU VMs don't support live migration.","Yes."),Y("The VM is stopped during maintenance, and can restart automatically.","Yes."),N("Terminate makes the GPU faster.","It doesn't change speed."),Y("So you should save your work regularly.","Yes.")]}
],

/* 06a-cleaning.html */
"l6a-cleaning": [
  {q:"Which are true about pandas?", options:[Y("It's an open-source Python library for data structures and data analysis.","Yes."),Y("Its name comes from \"panel data\".","Yes."),N("It's a Google Cloud service you pay for per query.","That's BigQuery (Lesson 7a)."),Y("It's usually imported as pd.","Yes.")]},
  {q:"Which are true about a DataFrame?", options:[Y("read_csv loads a file into one.","Yes."),Y("Its columns are Series.","Yes."),Y("df[\"age\"] returns the column called age.","Yes."),N("df[\"age\"] returns the row called age.","Brackets with a name pick a column; rows by position use iloc.")]},
  {q:"df.iloc[2:6] returns…", options:[Y("4 rows.","Yes."),Y("rows 2, 3, 4 and 5.","Yes."),N("rows 2 to 6.","The end index is excluded."),N("the columns 2 to 5.","A single slice in iloc picks rows.")]},
  {q:"What can you use pandas for, according to the material?", options:[Y("describe() to sanity-check a dataset with statistics.","Yes."),Y("Shuffling the whole dataset.","Yes."),Y("Efficient storage with PyTables and HDF5.","Yes."),N("Labelling images with human labellers.","That's the Data Labeling Service (Lesson 7b).")]},
  {q:"Which are true about Facets?", options:[Y("It's an open-source project from Google Research.","Yes."),Y("It has two parts: Overview and Deep Dive.","Yes."),Y("It can run in the browser or as a Jupyter notebook extension.","Yes."),N("It trains models faster.","It helps you understand data, not train.")]},
  {q:"What does Facets Overview show for each feature?", options:[Y("The percentage of missing values.","Yes."),Y("The percentage of zeros.","Yes."),Y("Mean, median and standard deviation.","Yes."),Y("How the training and test distributions compare.","Yes.")]},
  {q:"Which are true about Facets Deep Dive?", options:[Y("You can facet rows and columns by any feature.","Yes."),Y("You can click a data point to see its details.","Yes."),N("It only shows summary statistics.","That's Overview; Deep Dive shows every point."),Y("It can arrange data as a scatter plot.","Yes.")]},
  {q:"In the material's census example, which are true?", options:[Y("The data is from the 1994 US census.","Yes."),Y("The aim is to predict whether income is above or below $50,000 a year.","Yes."),Y("The 17–26 age group has a large share working 15–29 hours a week.","Yes."),N("Everyone works between 43 and 57 hours a week.","That band stays fairly constant across ages, but most people don't fall in it.")]}
],

/* 06b-sharing.html */
"l6b-sharing": [
  {q:"Which are true about Quick, Draw!?", options:[Y("It started as a Pictionary-style game.","Yes."),Y("It was first shown at Google I/O in 2016.","Yes."),Y("From 2017, a model guessed drawings in real time.","Yes."),N("It needs two human players.","Not since the model took over the guessing.")]},
  {q:"In which formats is the Quick, Draw! data available?", options:[Y("Raw .ndjson with timing for every stroke.","Yes."),Y("Simplified .ndjson.","Yes."),Y("A simplified binary format.","Yes."),Y("28 × 28 greyscale bitmaps in NumPy .npy format.","Yes.")]},
  {q:"Why are the 28 × 28 bitmaps useful?", options:[Y("They work with existing code written for MNIST.","Yes."),Y("They're greyscale images of a fixed size.","Yes."),N("They keep the timing of each stroke.","Only the raw files do."),N("They're in full colour.","They're greyscale.")]},
  {q:"What can you do with the Quick, Draw! dataset, according to the material?", options:[Y("Train your own recurrent neural network.","Yes."),Y("Explore it with Facets, using ready-made views.","Yes."),Y("Add your own custom class, such as a logo.","Yes."),N("Use it only inside the game.","It's open-sourced for anyone.")]},
  {q:"Which are true about Kaggle in the material?", options:[Y("It aims to be the place to find, share and analyse data.","Yes."),Y("Datasets and kernels can be private.","Yes."),Y("Kernels came with 16 GB of RAM, 4 CPUs and 6 hours of compute.","Yes."),N("Kernels can't install extra packages.","You can install more, or add a GPU.")]},
  {q:"What makes a dataset well documented on Kaggle?", options:[Y("A description of its context and contents.","Yes."),Y("Tags that make it easier to find.","Yes."),Y("A subtitle and a banner image.","Yes."),N("Keeping it private forever.","Private is for preparing; documentation is about making it understandable.")]},
  {q:"What does \"Commit and Run\" do?", options:[Y("Saves your notebook.","Yes."),Y("Runs it from top to bottom.","Yes."),N("Deletes the draft.","Drafts are what you keep if you close the tab first."),Y("Creates a version you can view and share.","Yes.")]},
  {q:"Which are true about sharing on Kaggle?", options:[Y("Forking copies the code, data and environment.","Yes."),Y("A forked notebook can be changed without affecting the original.","Yes."),Y("A dataset and its kernel can be made public separately.","Yes."),N("Making the dataset public automatically makes every kernel public.","They're separate.")]}
],

/* 07a-bigquery.html */
"l7a-bigquery": [
  {q:"Which are true about BigQuery public datasets?", options:[Y("Google pays for storing them.","Yes."),Y("You pay for the queries you run on them.","Yes."),Y("The first 1 TB of queries a month is free.","Yes."),N("You must download them before you can query them.","You query them where they are, in BigQuery.")]},
  {q:"Which examples of public datasets does the material give?", options:[Y("The New York City tree census.","Yes."),Y("Open Images.","Yes."),N("The 1994 US census.","That's the Facets example (Lesson 6a)."),N("Quick, Draw!","That's Lesson 6b.")]},
  {q:"Which are true about Open Images, according to the material?", options:[Y("About 9 million URLs of annotated images.","Yes."),Y("About 6,000 categories.","Yes."),Y("You can ask, for example, how many images show a certain object.","Yes."),N("It contains only 28 × 28 drawings.","That's Quick, Draw!.")]},
  {q:"What helps you get started with a public dataset?", options:[Y("The explanations that come with each dataset.","Yes."),Y("The Public Datasets page in BigQuery.","Yes."),Y("Combining it with tools such as Datalab, Facets and TensorFlow.","Yes."),N("A paid support contract.","Not needed to start.")]},
  {q:"Which model types does BigQuery ML support, according to the material?", options:[Y("Linear regression.","Yes."),Y("Binary logistic regression.","Yes."),Y("Multiclass logistic regression.","Yes."),N("Only deep neural networks.","The material names the three regressions.")]},
  {q:"Which are true about creating a model in BigQuery ML?", options:[Y("You add a CREATE MODEL statement to a SQL query.","Yes."),Y("A column named label is used as the value to predict.","Yes."),Y("The option input_label_cols sets another column as the label.","Yes."),N("You must write the training loop in Python.","It's all SQL.")]},
  {q:"Which are true about using a trained BigQuery ML model?", options:[Y("ML.EVALUATE gives metrics on the model's performance.","Yes."),Y("ML.PREDICT makes predictions.","Yes."),Y("Both wrap a SQL query and pass in the model.","Yes."),N("Predictions can only be made one row at a time.","ML.PREDICT runs on whole tables.")]},
  {q:"Where can you use BigQuery ML?", options:[Y("In the BigQuery UI.","Yes."),Y("From the command line.","Yes."),Y("Through the API.","Yes."),N("Only in a Jupyter notebook.","The UI, command line and API all work, with the same queries.")]}
],

/* 07b-labelling.html */
"l7b-labelling": [
  {q:"Which three resources does a labelling task need?", options:[Y("A dataset.","Yes."),Y("A label set.","Yes."),Y("Instructions.","Yes."),N("A trained model.","Labelling comes before training.")]},
  {q:"Which are true about the dataset resource?", options:[Y("It's a CSV file stored in Cloud Storage.","Yes."),Y("Each row is one item, such as an image or a text file.","Yes."),Y("You choose its data type: images, video or text.","Yes."),N("It must already contain the labels.","The point is to get labels you don't have yet.")]},
  {q:"Which are true about label sets?", options:[Y("They hold the labels labellers may use.","Yes."),Y("One label set can hold up to 100 labels.","Yes."),Y("You can combine label sets with different datasets.","Yes."),N("Each dataset can only ever use one label set.","You can mix and match.")]},
  {q:"What makes good labelling instructions?", options:[Y("A list of all labels, each with a description.","Yes."),Y("At least three positive and one negative example per label.","Yes."),Y("Clear handling of edge cases.","Yes."),N("Expert jargon, so only specialists understand.","They should work for labellers without domain knowledge.")]},
  {q:"How does the service keep labels accurate?", options:[Y("Several labellers label each item.","Yes."),Y("When they disagree, more opinions are gathered until there's a consensus or the maximum number of labellers is reached.","Yes."),Y("For bounding boxes, one labeller draws and another checks.","Yes."),N("The first answer is always final.","Disagreements bring in more labellers.")]},
  {q:"Which are true about data and security, according to the material?", options:[Y("Data is encrypted in transit and at rest.","Yes."),Y("Labellers see the data only during labelling.","Yes."),Y("The service is HIPAA compliant.","Yes."),Y("Labelling is done by officially onboarded subprocessors.","Yes.")]}
],

/* 08a-sklearn.html */
"l8a-sklearn": [
  {q:"Which are true about scikit-learn's history?", options:[Y("It was first called scikits.learn.","Yes."),Y("It started as a Google Summer of Code project.","Yes."),Y("\"Scikit\" comes from SciPy Toolkit.","Yes."),N("It was written by Google as part of TensorFlow.","It's an independent open-source library.")]},
  {q:"Why is scikit-learn a good tool for getting to know different models?", options:[Y("It has a large collection of algorithms.","Yes."),Y("Most models can be tried by changing very little code.","Yes."),Y("You can see how a model behaves with different parameter settings.","Yes."),N("It picks the best model for you automatically.","You choose. Picking the model for you is AutoML's job (Lesson 10).")]},
  {q:"Besides algorithms, what does scikit-learn offer tools for?", options:[Y("Loading and handling datasets.","Yes."),Y("Preprocessing pipelines.","Yes."),Y("Metrics.","Yes."),N("Labelling images with human labellers.","That's the Data Labeling Service (Lesson 7b).")]},
  {q:"In the material's zoo example, which are true?", options:[Y("Each animal is sorted into one of seven classes.","Yes."),Y("train_test_split shuffles and splits the data in one call.","Yes."),Y("The model is fitted with fit, evaluated with score and used with predict.","Yes."),N("The model must be an SVC; other models need a different API.","You can swap in another algorithm by changing one line.")]},
  {q:"How does the material export a trained scikit-learn model?", options:[Y("With the joblib library.","Yes."),Y("Using joblib.dump.","Yes."),Y("joblib is imported from sklearn.externals.","Yes, in the material. Today: import joblib."),N("As a SavedModel with export_savedmodel.","That's TensorFlow (Lesson 5b).")]},
  {q:"Which are steps for putting a scikit-learn model on Cloud ML Engine?", options:[Y("Upload the file to Cloud Storage.","Yes."),Y("Name the file model.joblib.","Yes."),Y("Create a model and a version, saying it's a scikit-learn model.","Yes."),N("Convert the model to TensorFlow first.","ML Engine serves scikit-learn models as they are.")]},
  {q:"When creating the version, what must you choose to match your model?", options:[Y("The ML Engine runtime version.","Yes."),Y("The Python version used to export the model.","Yes."),Y("The framework: scikit-learn.","Yes."),N("The number of GPUs in your laptop.","Your laptop has nothing to do with it.")]},
  {q:"Which are true about serving and predictions on Cloud ML Engine?", options:[Y("It first served only TensorFlow models, and later scikit-learn and XGBoost too.","Yes."),Y("You can switch between scikit-learn, TensorFlow and XGBoost without reworking your architecture.","Yes."),Y("You send the data as a simple array in JSON.","Yes."),N("Predictions can only be made inside the Kaggle kernel that trained the model.","Once deployed, any application can call it.")]}
],

/* 08b-keras-pytorch.html */
"l8b-keras-pytorch": [
  {q:"How does the material describe Keras?", options:[Y("A high-level neural-network API written in Python.","Yes."),Y("User-friendly, modular and extensible.","Yes."),Y("Built on top of TensorFlow.","Yes, in the material."),N("A hardware chip for training neural networks.","That's a TPU (Lesson 13).")]},
  {q:"Which are true about using Keras?", options:[Y("It can be used inside TensorFlow as tf.keras.","Yes."),Y("It also exists as a standalone library.","Yes."),Y("In a Kaggle kernel nothing needs installing.","Yes."),N("The standalone library has more features than the TensorFlow version.","The material says the TensorFlow version has the same APIs plus extra features.")]},
  {q:"How is Fashion-MNIST prepared in the material's Keras example?", options:[Y("Pixel values are divided by 255.","Yes."),Y("Labels are one-hot encoded into arrays of length 10.","Yes."),Y("Each training example has 784 pixel columns.","Yes."),N("The images are enlarged to 256 × 256.","They stay 28 × 28, flattened to 784 columns.")]},
  {q:"Which are true about the material's Keras model and its training?", options:[Y("The hidden layers use ReLU and the last layer uses softmax.","Yes."),Y("Compiling needs a loss, an optimiser and metrics.","Yes."),Y("It trains for 2 epochs with a batch size of 128.","Yes."),N("Softmax is used in every layer.","Only in the output layer; the hidden layers use ReLU.")]},
  {q:"Why convert a Keras model to a TensorFlow estimator, according to the material?", options:[Y("To scale up to larger datasets.","Yes."),Y("To train across several machines, with distributed training built in.","Yes."),Y("To make serving easier once training is done.","Yes."),N("Because Keras models can't be trained at all.","They train fine with fit; estimators help with scale.")]},
  {q:"Which function converts a Keras model to an estimator?", options:[Y("model_to_estimator","Yes."),N("export_savedmodel","That exports an estimator."),N("train_test_split","That's scikit-learn."),N("joblib.dump","That saves a scikit-learn model.")]},
  {q:"How do you write the estimator's input function after converting?", options:[Y("Find the model's input name with model.input_names.","Yes."),Y("Use that name (in the material, dense_3_input) as the key for the features.","Yes."),Y("Keep the labels one-hot encoded, as in Keras.","Yes."),N("Rename the Keras input to anything you like inside the input function.","The key must match the name Keras chose.")]},
  {q:"Which are true about exporting?", options:[Y("model.save exports a Keras model as an HDF5 file.","Yes."),Y("export_savedmodel needs an export path and a serving input receiver function.","Yes."),Y("The exported TensorFlow model is a file plus a variables folder, which you can zip or tar.","Yes."),N("Both Keras and estimators export to a single .joblib file.","That's scikit-learn.")]},
  {q:"Where can you run PyTorch with no installation or setup?", options:[Y("Colab.","Yes."),Y("Kaggle kernels.","Yes."),N("Only on a TPU pod.","Colab and Kaggle work with just a sign-in."),N("Nowhere: PyTorch always needs a local install.","Colab and Kaggle come with it.")]},
  {q:"Which are true about Colab and Kaggle for PyTorch?", options:[Y("Colab can import public .ipynb files directly from GitHub.","Yes."),Y("Kaggle has a large library of community kernels to start from.","Yes."),Y("Many Kaggle kernels come with discussion and notes.","Yes."),N("Kaggle kernels can only run TensorFlow.","The material uses them for PyTorch.")]},
  {q:"What do Deep Learning VMs offer PyTorch developers?", options:[Y("Images with PyTorch already installed.","Yes."),Y("NVIDIA drivers, so GPUs can be used.","Yes."),Y("Full control of the environment, with work saved on the VM.","Yes."),N("Free unlimited TPUs forever.","That's not what the material says.")]},
  {q:"What was Google doing with the PyTorch team, according to the material?", options:[Y("Enabling TensorBoard support for watching training.","Yes."),Y("Enabling TPU support.","Yes."),Y("Inviting ideas for PyTorch on Cloud TPUs through a Google group.","Yes."),N("Replacing PyTorch with TensorFlow.","They were improving PyTorch support.")]}
],

/* 09a-hub-js.html */
"l9a-hub-js": [
  {q:"Which are true about TensorFlow Hub?", options:[Y("It's a library for publishing, discovering and using reusable parts of models.","Yes."),Y("Its main use is transfer learning.","Yes."),Y("The reusable parts are called modules.","Yes."),N("It's a hardware accelerator.","That's a TPU.")]},
  {q:"How do you bring a TF Hub module into a TensorFlow program?", options:[Y("Create a module object from a URL.","Yes."),Y("Or from a file-system path.","Yes."),N("Retrain the module from scratch first.","The point is to reuse what it already learned."),N("Email the TF Hub team for a copy.","It's loaded in code.")]},
  {q:"Which image models does the material list on TF Hub?", options:[Y("Inception (V1, V2, V3).","Yes."),Y("MobileNet.","Yes."),Y("NASNet, PNASNet and ResNet.","Yes."),N("BigQuery ML.","That's machine learning in SQL (Lesson 7a).")]},
  {q:"Which are true about TF Hub's text models?", options:[Y("They include the Universal Sentence Encoder, ELMo and NNLM.","Yes."),Y("They were trained on datasets such as the 1 billion word benchmark and Google News.","Yes."),Y("A guide shows them classifying movie reviews.","Yes."),N("Anyone who builds a good model is forbidden to publish it there.","TF Hub encourages you to publish your own modules.")]},
  {q:"What is TensorFlow.js?", options:[Y("TensorFlow for JavaScript.","Yes."),Y("A way to run machine learning directly in the browser.","Yes."),Y("An ecosystem that grew out of deeplearn.js.","Yes."),N("A Python-only library.","It's JavaScript.")]},
  {q:"What can you do with TensorFlow.js, according to the material?", options:[Y("Train a convolutional neural network in the browser.","Yes."),Y("Build interactive apps such as a webcam-controlled Pac-Man game.","Yes."),Y("Import TensorFlow and Keras models.","Yes."),Y("Keep training an imported model with your own data.","Yes.")]},
  {q:"How did TensorFlow.js compare for speed, according to the material?", options:[Y("With WebGL, predictions were about 1.5–2 times slower than Python TensorFlow with AVX.","Yes."),Y("Training large models was about 10–15 times slower in the browser.","Yes."),N("It was always faster than Python.","Slower, but it runs on the client."),N("It couldn't train at all.","It can train in the browser.")]},
  {q:"Where does the material send you to learn TensorFlow.js?", options:[Y("js.tensorflow.org.","Yes."),Y("To tutorials that build on each other, worked through from the top down.","Yes."),N("Only to printed books.","The website has documentation, tutorials and examples."),N("To the BigQuery console.","That's unrelated.")]},
  {q:"Why is the TensorFlow.js converter needed?", options:[Y("Keras saves models as HDF5 files, which TensorFlow.js can't load directly.","Yes."),Y("It converts the model into a folder with model.json.","Yes."),N("It converts JavaScript code into Python.","It turns a Python-trained model into a browser format."),N("It trains the model faster.","It only changes the format.")]},
  {q:"Which are true about installing and running the converter?", options:[Y("Install it with pip install tensorflowjs.","Yes."),Y("Give it a flag saying the input is a Keras model.","Yes."),Y("Give it the HDF5 file and an output folder, such as tfjs_files.","Yes."),N("The pip package is called tensorflowjs_converter.","The package is tensorflowjs; the command is tensorflowjs_converter.")]},
  {q:"What's in the converter's output folder?", options:[Y("A model.json file.","Yes."),Y("Weight files split into shards.","Yes."),Y("Shards that load faster and can be cached by the browser.","Yes."),N("Only the original .h5 file, unchanged.","The converter writes new files.")]},
  {q:"Which are true about using the converted model?", options:[Y("The last step is loading it in JavaScript from the URL where the files are hosted.","Yes."),Y("It runs on the client side.","Yes."),Y("It's a poor fit when the model itself must be kept secure.","Yes."),N("It needs a Python server to answer each prediction.","It runs in the browser.")]}
],

/* 09b-ios-jax.html */
"l9b-ios-jax": [
  {q:"Which steps are part of building the material's custom object-recognition app?", options:[Y("Gathering and labelling photos with bounding boxes.","Yes."),Y("Training with the TensorFlow Object Detection API.","Yes."),Y("Building an iOS client app that asks the trained model for predictions.","Yes."),N("Writing every layer of the detector from scratch.","The demo used transfer learning from a pre-trained model.")]},
  {q:"How does transfer learning help in the object-detection demo?", options:[Y("It starts from a model already trained on millions of images.","Yes."),Y("It updates that model with the new photos.","Yes."),Y("Training takes hours instead of days.","Yes."),N("It removes the need for any labelled photos.","You still need labelled examples of your own object.")]},
  {q:"Which are true about the data formats in the demo?", options:[Y("Labelled photos are first saved in Pascal VOC format, an XML file with box coordinates and labels.","Yes."),Y("A script converts them into TFRecord files.","Yes."),Y("TFRecord is the format the Object Detection API reads.","Yes."),N("The photos must be converted to CSV first.","A CSV list is AutoML Vision's format (Lesson 10a).")]},
  {q:"Which are true about the cloud side of the iOS app?", options:[Y("Uploading a photo to Firebase Storage triggers a Cloud Function.","Yes."),Y("The function resizes and base64-encodes the photo before asking ML Engine for a prediction.","Yes."),Y("A box is drawn only if the confidence is above 70%.","Yes."),Y("A Firestore listener tells the app as soon as the result is ready.","Yes.")]},
  {q:"Which are true about JAX?", options:[Y("It comes from Google Research.","Yes."),Y("It can automatically differentiate Python and NumPy functions.","Yes."),Y("It can differentiate through loops, branches, recursion and closures.","Yes."),N("It's an official Google product with no known bugs.","It's a research project: expect sharp edges.")]},
  {q:"Which differentiation modes does JAX support?", options:[Y("Reverse mode (back-propagation), with grad.","Yes."),Y("Forward mode.","Yes."),Y("The two combined in any order.","Yes."),N("Only first derivatives.","It can take derivatives of derivatives.")]},
  {q:"How does JAX use XLA?", options:[Y("XLA is a compiler for linear algebra.","Yes."),Y("It fuses operations to avoid unnecessary memory writes.","Yes."),Y("It lets JAX run NumPy programs on GPUs and TPUs.","Yes."),N("XLA is a dataset of handwritten digits.","That's MNIST.")]},
  {q:"Which are true about JAX's function wrappers?", options:[Y("jit compiles your own functions just in time into XLA-optimised kernels.","Yes."),Y("pmap runs a function in parallel across several devices.","Yes."),Y("vmap turns a one-example function into a batch function.","Yes."),N("vmap draws bounding boxes.","It's vectorisation, nothing to do with boxes.")]}
],

/* 10a-automl.html */
"l10a-automl": [
  {q:"What is AutoML Vision for?", options:[Y("Building a custom image model from your own labelled photos.","Yes."),Y("Deploying that model so it can be used.","Yes."),N("Labelling your photos for you with human labellers.","That's the Data Labeling Service (Lesson 7b)."),N("Reading text from any photo with no training.","That's the ready-made Vision API.")]},
  {q:"How does the material collect many labelled photos quickly?", options:[Y("By filming each object on video.","Yes."),Y("By using ffmpeg to cut the videos into frames.","Yes."),Y("By aiming for hundreds of photos per label.","Yes."),N("By downloading random photos from the web without labels.","They must be labelled.")]},
  {q:"How should the photos be organised in Cloud Storage?", options:[Y("Uploaded with gsutil.","Yes."),Y("Copying the local folder structure.","Yes."),Y("One folder per label.","Yes."),N("All in one folder, with the labels in the file names only.","The material uses a folder per label.")]},
  {q:"Which are true about the CSV file for AutoML Vision?", options:[Y("It lists each photo's Cloud Storage path and its label.","Yes."),Y("The material builds it with pandas in a Jupyter notebook.","Yes."),Y("It's exported with index=False and header=False.","Yes."),N("It must include a header row naming the columns.","AutoML wants no header.")]},
  {q:"How do you train a model in AutoML Vision?", options:[Y("Press Train.","Yes."),Y("Start with the simple model option and evaluate it.","Yes."),N("Write a training loop in Python.","No code is needed."),N("Choose every layer of the network yourself.","The service builds the model.")]},
  {q:"What can you do if the statistics show mislabelled images?", options:[Y("Correct the labels.","Yes."),Y("Press Retrain.","Yes."),N("Nothing: AutoML models can't be retrained.","There's a Retrain button."),N("Delete the model and switch to a ready-made API.","Fix the data and retrain.")]},
  {q:"What happened when the model saw new photos, according to the material?", options:[Y("It recognised the main objects.","Yes."),Y("It also identified other objects in the background.","Yes."),Y("It found a yellow chair in a photo of mostly blue chairs.","Yes."),N("It refused to answer.","Its top answer was good.")]},
  {q:"Which are advantages of AutoML Vision, according to the material?", options:[Y("No code is needed to train and deploy.","Yes."),Y("The model is available through a REST API as soon as it's trained.","Yes."),Y("You can focus on preparing your data.","Yes."),N("It works well even with wrongly labelled data.","The statistics help you find and fix mislabelled images.")]},
  {q:"Which data types can AutoML Tables handle?", options:[Y("Numbers and classes.","Yes."),Y("Strings and timestamps.","Yes."),Y("Lists and nested fields.","Yes."),N("Only numbers.","It handles many types.")]},
  {q:"How can you import training data into AutoML Tables?", options:[Y("Choose a table in BigQuery.","Yes."),Y("Choose a file in Cloud Storage.","Yes."),Y("Then edit the suggested schema and choose the column to predict.","Yes."),N("Type the rows in by hand in the console.","You import from BigQuery or Cloud Storage.")]},
  {q:"Which are true about training in AutoML Tables?", options:[Y("The Analyze tab gives statistics about each column first.","Yes."),Y("You can set a maximum training budget.","Yes."),Y("It selects the model and tunes it during training.","Yes."),N("You must write code to tune the hyperparameters.","It's automatic.")]},
  {q:"How can you get predictions from an AutoML Tables model?", options:[Y("Online predictions through the REST API.","Yes."),Y("Batch predictions on whole files or tables.","Yes."),Y("Test requests in the browser editor, without a local environment.","Yes."),N("Only by exporting the model to a phone.","Online and batch predictions are built in.")]}
],

/* 10b-text-translation.html */
"l10b-text-translation": [
  {q:"Why use AutoML Natural Language for the material's Stack Overflow example?", options:[Y("Tagging questions by hand is tedious.","Yes."),Y("Standard pre-trained models can struggle with specialist language.","Yes."),Y("It lets you try ideas without dealing with tokenising or embeddings.","Yes."),N("Because the data can't be stored in BigQuery.","The data comes from BigQuery's public datasets.")]},
  {q:"Which preparation steps does the material apply to the questions?", options:[Y("Join the title and the body.","Yes."),Y("Remove HTML formatting.","Yes."),Y("Replace the vertical bars between tags with commas.","Yes."),N("Translate every question into French.","Not part of it.")]},
  {q:"Why replace words like \"tensorflow\" with \"avocado\"?", options:[Y("So the model can't use the library's name as a shortcut.","Yes."),Y("Because some TensorFlow questions never mention TensorFlow.","Yes."),Y("So the model learns from the other clues in the text.","Yes."),N("Because AutoML can't read the letter T.","Obviously not.")]},
  {q:"What does AutoML Natural Language give you to judge the model?", options:[Y("False positives and false negatives for each class.","Yes."),Y("Precision, recall and F1 score.","Yes."),Y("A Predict tab to try sample questions.","Yes."),N("Nothing until the model is in production.","Evaluation comes right after training.")]},
  {q:"Which steps set up the Translation API?", options:[Y("Enable the API in your project.","Yes."),Y("Create a service account with the Cloud Translation API Editor role.","Yes."),Y("Generate a JSON key for authentication.","Yes."),N("Train a translation model first.","The API is ready-made.")]},
  {q:"Which are true about languages in the Translation API?", options:[Y("It can identify more than 100 languages.","Yes."),Y("The source language is optional.","Yes."),Y("You set the target language.","Yes."),N("You must always say the source language.","It can detect it.")]},
  {q:"What is the Translation API's glossary feature for?", options:[Y("Translating specific terms, like product or company names, consistently.","Yes."),Y("Domain-specific terminology.","Yes."),Y("It's a file of source and target phrases stored in Cloud Storage.","Yes."),N("Making translations shorter.","It controls specific terms.")]},
  {q:"Which are true about batch translation?", options:[Y("The files to translate are uploaded to Cloud Storage.","Yes."),Y("You can ask for several target languages at once.","Yes."),Y("The translations are stored in Cloud Storage.","Yes."),N("It only works for one file at a time.","It's for many files.")]},
  {q:"When is AutoML Translation a better fit than the Translation API?", options:[Y("For specialist vocabulary the general model gets wrong.","Yes."),Y("When you don't have a glossary, or need more control over word choice.","Yes."),Y("When you have good sentence pairs from your own field.","Yes."),N("For everyday text with no special terms.","The general API is great for that.")]},
  {q:"Which are steps in creating an AutoML Translation model?", options:[Y("Create a dataset, choosing the source and target languages.","Yes."),Y("Upload your files, stored in Cloud Storage.","Yes."),Y("Train the model, which can take several hours.","Yes."),N("Label each sentence as positive or negative.","That's sentiment, not translation.")]},
  {q:"Which are true about the BLEU score?", options:[Y("It compares a machine translation with a human (ground-truth) translation.","Yes."),Y("A higher score means more overlap between them.","Yes."),Y("It's used to evaluate an AutoML Translation model.","Yes."),N("It measures how fast the model translates.","It measures overlap, not speed.")]},
  {q:"Which are true about the material's AutoML Translation examples and testing?", options:[Y("Translating ML terms for Spanish-speaking developers in Peru.","Yes."),Y("A financial-reporting platform translating for Peru, India and France.","Yes."),Y("Comparing your model with Google's NMT model in the Predict tab.","Yes."),N("AutoML Translation supports only English and Spanish.","Over a hundred language pairs.")]}
],

/* exam-sprint.html: the 15 topics of Lessons 11 to 15, four questions each */
"sprint-a": [
  {q:"What do the layers of a convolutional neural network (CNN) respond to?", options:[Y("Early layers: simple lines, shapes and patterns.","Yes, close to the input."),Y("Later layers: complex things, such as parts of objects or animals.","Yes, the deeper, the more complex."),Y("The final layers: the categories the network can choose from.","Yes, that's where its conclusion comes out."),N("Every layer: whole objects.","Only the deeper layers get that far.")]},
  {q:"How do you make a picture that shows what one neuron is looking for?", options:[Y("Start from random noise and keep adjusting the picture until the neuron responds as strongly as possible.","Yes, you optimise the input, not the network."),N("Retrain the network on that one neuron.","The network stays as it is; only the picture changes."),N("Delete the neuron and see what's missing.","That's not what the material describes."),N("Take the photo with the most pixels.","Size has nothing to do with it.")]},
  {q:"Which are true about Lucid?", options:[Y("It's a library for visualising neural networks.","Yes."),Y("You say which layer, channel or neuron you want, and it does the optimising.","Yes, no loop to write yourself."),Y("It can visualise a whole channel as well as a single neuron.","Yes, and blends between two of them."),N("It labels training photos for you.","That's the data labeling service.")]},
  {q:"What is a neuron's activation?", options:[Y("A number that says how strongly it responds to an input.","Yes."),Y("A value that can be positive or negative.","Yes, they stand for different kinds of response."),N("The number of photos it was trained on.","No, it's about one input."),N("Always a value between 0 and 1.","It can be larger, and it can be negative.")]},
  {q:"What do activation grids show?", options:[Y("Which features respond most in each region of an image.","Yes."),Y("How strongly each region responds, when the cells are scaled by strength.","Yes, bigger cell, stronger response."),Y("How the response changes from layer to layer, if you make one per layer.","Yes."),N("The price of training the network.","No.")]},
  {q:"How is an activation atlas made?", options:[Y("Feed in many example images and record the activations.","Yes."),Y("Project those activations down to two dimensions and divide them into a grid.","Yes."),Y("Average the activations inside each cell of the grid.","Yes, and scale the cell by how many there are."),N("Ask people to draw what they think the network sees.","No people involved.")]},
  {q:"What can you do with the activation atlas's web page?", options:[Y("Move through the space and watch the pictures change smoothly.","Yes."),Y("Filter it to one class, such as great white shark.","Yes."),N("Retrain the network from the browser.","It's for looking, not training."),N("Only see the last layer.","You can look at different layers.")]},
  {q:"In the material's trick with a baseball, what happened?", options:[Y("A baseball was pasted onto a photo of a grey whale.","Yes."),Y("After some resizing and moving, the network said great white shark.","Yes, it didn't work straight away."),Y("It showed that a network can learn odd connections.","Yes, and an atlas helps you find them."),N("It worked at once, whatever the size or position.","The first try failed.")]}
],
"sprint-b": [
  {q:"What is natural language generation (NLG)?", options:[Y("Turning structured data into natural-sounding text.","Yes, such as a weather table into a sentence."),Y("A part of natural language processing (NLP).","Yes."),Y("Useful in assistants and chatbots.","Yes, conversational user interfaces."),N("Turning speech into a sound file.","No, that's just recording.")]},
  {q:"What are the weak points of filling in templates?", options:[Y("The result sounds robotic.","Yes, there's no conversational flow."),Y("Every new subject or language needs new rules.","Yes, so it doesn't scale."),N("It can't use structured data.","It does: the data fills the blanks."),N("It needs a huge training set.","Templates need no training at all.")]},
  {q:"Why do recurrent neural networks (RNNs) suit language?", options:[Y("Their output feeds back in, so they remember what came earlier.","Yes, the feedback loop."),Y("Language is a sequence, and they handle data step by step.","Yes."),N("They ignore word order.","That's bag of words. RNNs use the order."),N("They need no training examples.","They learn from examples of data and text.")]},
  {q:"In the material's text generator, what's true?", options:[Y("It writes one character at a time.","Yes, a character-based RNN."),Y("It learned which piece of data to look at, at each step.","Yes, that's attention."),Y("Nobody told it to look there: it learned that from examples.","Yes, that's the diagonal line in the picture."),N("It fills in a fixed template.","The point was to get away from templates.")]},
  {q:"What does bag of words do?", options:[Y("It turns text into an array of numbers, one place per vocabulary word.","Yes."),Y("It ignores the order of the words in the sentence.","Yes, only which words are there counts."),N("It keeps the grammar of the sentence.","Grammar and order are lost."),N("It gives similar words similar numbers.","It knows nothing about meaning.")]},
  {q:"In bag of words, which order does matter?", options:[Y("The order of the words in the vocabulary list.","Yes, it decides which place belongs to which word."),N("The order of the words in the sentence.","That's thrown away."),N("The order of the sentences in the text.","Not used."),N("The order of the letters in a word.","Words are looked up whole.")]},
  {q:"One text can have several labels at once. What does the example model use?", options:[Y("A sigmoid activation on the output.","Yes, each label gets its own yes or no."),Y("Binary cross-entropy as the loss.","Yes, it goes with sigmoid."),N("Softmax on the output.","Softmax makes the labels compete for one answer."),N("Mean squared error, because the labels are prices.","The labels are topics.")]},
  {q:"Which are true about the bag-of-words code in the material?", options:[Y("Keras's Tokenizer class builds the vocabulary.","Yes."),Y("You choose the vocabulary size, and it keeps the most common words.","Yes."),Y("The model is an ordinary fully connected deep neural network.","Yes."),N("It only works with images turned into text.","It works on text.")]}
],
"sprint-c": [
  {q:"Which are true about the first TPU (v1)?", options:[Y("It was a PCI Express card that fitted existing server racks.","Yes."),Y("It ran at 700 MHz and used 40 watts.","Yes."),Y("It could only make predictions, not train.","Yes, training came with v2."),N("Anyone could rent it.","It worked inside Google's own services.")]},
  {q:"What is quantisation in the TPU v1?", options:[Y("Mapping 32-bit floating-point numbers to 8-bit integers.","Yes."),Y("A way to fit more multipliers on one chip.","Yes, smaller numbers need less room."),N("Splitting the data over several machines.","That's distributed training."),N("Raising the precision to 64 bits.","It lowers the precision.")]},
  {q:"What makes the TPU's matrix processor so fast?", options:[Y("A systolic array: large matrix calculations wired into the chip.","Yes."),Y("It doesn't need to go back to memory during the calculation.","Yes, that saves time and energy."),Y("In the comparison with printers, it stamps out a whole page at once.","Yes: CPU a letter, GPU a line, TPU a page."),N("A clock speed far above any CPU.","700 MHz is modest. It does far more per tick.")]},
  {q:"Where did Google use the TPU v1?", options:[Y("Google Photos","Yes."),Y("Google Translate","Yes."),Y("The AlphaGo match in South Korea","Yes."),N("Kaggle competitions","Not mentioned.")]},
  {q:"What does one TPU v2 board hold?", options:[Y("Four chips, with two cores each.","Yes, so 8 cores."),Y("64 GB of high-bandwidth memory.","Yes, 8 GB for each core."),Y("In every core: a matrix, a vector and a scalar unit.","Yes."),N("One chip, like the v1.","The v2 board has four.")]},
  {q:"Which are true about bfloat16?", options:[Y("It has the range of a 32-bit floating-point number.","Yes."),Y("It takes the space of a 16-bit number.","Yes."),Y("The b stands for Google Brain.","Yes, the team that introduced it."),N("It's more precise than a normal 16-bit float.","It has fewer decimal places, and that's fine for neural networks.")]},
  {q:"Which are true about a TPU v2 pod?", options:[Y("It joins 64 TPUs.","Yes."),Y("It has 512 cores.","Yes: 64 × 4 chips × 2 cores."),Y("You can use it as if it were one machine.","Yes, or use part of a pod."),N("You can only use a whole pod.","A quarter or half pod works too.")]},
  {q:"What's new in the TPU v3?", options:[Y("Water cooling, so more TPUs fit in the same space.","Yes."),Y("A full pod is eight times as fast as a v2 pod.","Yes."),Y("A full pod gives over 100 petaflops.","Yes, against just over 11 for v2."),N("It can only make predictions.","v2 and v3 both train and predict.")]}
],
"sprint-d": [
  {q:"Why use TensorFlow Privacy?", options:[Y("So the model learns general patterns, not facts about one person.","Yes."),Y("Because a trained model can sometimes give away its training examples.","Yes, that's the risk."),N("To encrypt the training data on disk.","It changes training, not storage."),N("To make training faster.","It adds work.")]},
  {q:"How does TensorFlow Privacy change the gradients?", options:[Y("It clips them, so no example has too much effect.","Yes."),Y("It averages several small gradient updates.","Yes."),Y("It adds random Gaussian noise.","Yes."),N("It removes every second gradient.","No.")]},
  {q:"What do you change in your code to use TensorFlow Privacy?", options:[Y("The optimiser: you swap in one from the library.","Yes."),N("The whole model architecture.","It stays the same."),N("The labels in the training data.","They stay the same."),N("The programming language.","No.")]},
  {q:"Which are true about TensorFlow Privacy?", options:[Y("It's based on differential privacy, which gives a mathematical guarantee.","Yes."),Y("It adds a few hyperparameters, such as clipping and noise level.","Yes, with sensible starting values."),Y("In the financial-news example, the two models disagreed mostly on unusual sentences.","Yes, so look at more than the accuracy."),N("It always makes the model more accurate.","Accuracy can drop a little.")]},
  {q:"What is the What-If Tool?", options:[Y("An open-source tool from Google's People and AI Research team.","Yes, PAIR."),Y("A way to inspect a model with very little code.","Yes."),Y("A tool for structured data and text.","Yes, its speciality in the material."),N("A tool for collecting new training data.","It looks at a model you already have.")]},
  {q:"Where can you use the What-If Tool?", options:[Y("In a Jupyter notebook","Yes."),Y("In Colab","Yes."),Y("Inside TensorBoard","Yes."),N("Only on Google's own servers","It runs in your notebook.")]},
  {q:"What is a nearest counterfactual?", options:[Y("The most similar data point that got a different prediction.","Yes, it shows what tips the balance."),N("The most similar data point with the same prediction.","It has to be a different one."),N("A data point with a missing label.","No."),N("The model's average prediction.","No.")]},
  {q:"What can you do on the What-If Tool's Performance and Fairness tab?", options:[Y("Move the prediction threshold and watch the confusion matrix change.","Yes."),Y("Slice the data by up to two fields.","Yes."),Y("Try different fairness strategies.","Yes."),N("Retrain the model with new layers.","It doesn't train.")]},
  {q:"What does AI Explanations tell you?", options:[Y("How much each feature contributed to one prediction.","Yes, feature attributions."),Y("Whether the model behaves as you'd expect, or shows bias.","Yes, that's what you use it for."),N("How much the prediction cost.","No."),N("Which programmer wrote the model.","No.")]},
  {q:"Which are true about Shapley values?", options:[Y("They come from cooperative game theory.","Yes."),Y("Each feature is treated as a player and gets credit for the outcome.","Yes."),N("They only work for images.","They work for any features."),N("They're a kind of activation function.","No.")]},
  {q:"Which attribution method suits which model?", options:[Y("Integrated gradients: neural networks and other differentiable models.","Yes, also with many features."),Y("Sampled Shapley: models that aren't differentiable, such as ensembles of trees.","Yes."),N("Integrated gradients: ensembles of trees.","Trees have no gradients to follow."),N("Sampled Shapley: only models without features.","It gives credit to features, so it needs them.")]},
  {q:"Your model was made with Keras, and you want AI Explanations as the material describes it. What applies?", options:[Y("Convert the model to an estimator with model_to_estimator.","Yes."),Y("The model must be TensorFlow 1.x.","Yes, at the time of the video."),Y("You can combine it with the What-If Tool.","Yes, the Colab guides show how."),N("Rewrite the model in PyTorch.","Only TensorFlow models were supported.")]}
],
"sprint-e": [
  {q:"What is the goal of Kubeflow?", options:[Y("To make machine-learning workflows on Kubernetes easy, portable and scalable.","Yes."),N("To replace Kubernetes.","It runs on Kubernetes."),N("To store data in a warehouse.","That's BigQuery."),N("To write Python notebooks for you.","No.")]},
  {q:"Where can Kubeflow run?", options:[Y("On a laptop","Yes."),Y("On your own servers","Yes, bare metal."),Y("In a public cloud","Yes."),N("Only on Google Cloud","It aims to work with any Kubernetes.")]},
  {q:"Which are true about Kubeflow?", options:[Y("It's an open-source project.","Yes."),Y("It started as a way to open-source how Google runs TensorFlow, TFX.","Yes, TensorFlow Extended."),Y("On Google Kubernetes Engine there's a click-to-deploy page.","Yes: project, name, zone."),N("It only works with TensorFlow.","It grew into a framework for many libraries and clouds.")]},
  {q:"You trained a model with Kubeflow. Where can the exported model go?", options:[Y("To a disk inside the cluster.","Yes."),Y("To a Cloud Storage bucket, for use outside the cluster.","Yes."),N("Nowhere: it can't leave the cluster.","A bucket makes sharing easy."),N("Only to the laptop that started the training.","No.")]},
  {q:"What does AI Platform Pipelines set up for you?", options:[Y("Kubeflow Pipelines with TFX","Yes."),Y("On Google Kubernetes Engine","Yes."),N("A BigQuery dataset","No."),N("A Kaggle competition","No.")]},
  {q:"Why use AI Platform Pipelines?", options:[Y("Workflows become reproducible and reusable.","Yes."),Y("It brings DevOps habits to machine learning: MLOps.","Yes."),Y("Ready-made TFX components save you building every step.","Yes."),N("Models no longer need evaluating.","Evaluating is one of the steps.")]},
  {q:"TFX or the Kubeflow Pipelines SDK? Which are right?", options:[Y("TFX if you work with TensorFlow.","Yes, and it has more ready-made parts."),Y("Kubeflow Pipelines for scikit-learn, PyTorch or anything else.","Yes, any library."),N("Kubeflow Pipelines is the more opinionated of the two.","TFX is. Kubeflow Pipelines is open-ended."),N("TFX is the only way to build a pipeline.","There are two SDKs.")]},
  {q:"Which are true about the Pipelines dashboard?", options:[Y("Each run gives a new set of outputs.","Yes."),Y("Runs are grouped into experiments.","Yes, and you choose the names."),Y("One experiment can hold runs of different pipelines.","Yes."),N("It can only show tables.","It also shows confusion matrices, ROC curves, TensorBoard and more.")]}
],
"sprint-f": [
  {q:"What are built-in algorithms on AI Platform Training for?", options:[Y("Training a model without writing code.","Yes."),Y("The middle ground between AutoML and full custom training.","Yes."),N("Only for predicting, not training.","They train."),N("Replacing your training data.","You bring the data.")]},
  {q:"What must the CSV file look like for a built-in algorithm?", options:[Y("No header row","Yes, headerless."),Y("The label in the first column","Yes, the prediction target comes first."),Y("Stored in Cloud Storage","Yes, you give its path."),N("The label in the last column","First, not last.")]},
  {q:"How can you give validation and test data to a built-in algorithm?", options:[Y("As separate files","Yes. Make sure all three represent the same reality."),Y("As a percentage of the training data","Yes, recommended if the data is well mixed."),N("Only by typing it into the console","No."),N("You can't: it uses the training data for everything","You can set data apart.")]},
  {q:"The US Census example: what's true?", options:[Y("It predicts whether income is above or below $50,000 a year.","Yes."),Y("It's binary classification.","Yes, two classes."),N("It predicts the exact income.","That would be regression."),N("It sorts photos of houses.","It's a table.")]},
  {q:"What can AI Platform Optimizer improve?", options:[Y("Hyperparameters, such as learning rate and batch size.","Yes."),Y("The colours and font size of a subscription button.","Yes, like a cleverer A/B test."),Y("Any system whose result you can measure.","Yes, not only machine learning."),N("Only models trained on AI Platform.","It works for any system, anywhere.")]},
  {q:"In AI Platform Optimizer, what is a trial?", options:[Y("One set of input values with a measured result.","Yes."),N("The description of the whole problem.","That's the study configuration."),N("A free month of Google Cloud.","No."),N("A finished model in production.","No.")]},
  {q:"When does a study in AI Platform Optimizer end?", options:[Y("When it reaches the number of trials you set.","Yes."),Y("When you stop it yourself.","Yes."),N("Always after one trial.","It goes on, learning from each result."),N("When the clock strikes midnight.","No.")]},
  {q:"HyperTune and AI Platform Optimizer: what's true?", options:[Y("HyperTune is built into AI Platform Training.","Yes."),Y("They share the same technology.","Yes, says the video."),Y("Anything that can call a REST API can use Optimizer.","Yes: a laptop, a data centre, another service."),N("Optimizer only works inside AI Platform Training.","That's HyperTune.")]}
],
"sprint-g": [
  {q:"Why use a custom container for training?", options:[Y("It starts faster: everything is already installed.","Yes."),Y("You can use any machine-learning framework.","Yes, and switch later."),Y("You choose the exact version of a library, old or new.","Yes."),N("Google writes the training code for you.","You bring your own code.")]},
  {q:"You build your own container image. Which are true?", options:[Y("You must install extras yourself, such as GPU support or hyperparameter tuning.","Yes."),Y("You describe the image in a Dockerfile.","Yes."),Y("It's wise to test the image on your own computer first.","Yes, build it and run it."),N("GPU support is always added for you.","Only if you put it in.")]},
  {q:"How does AI Platform find your container?", options:[Y("You upload the image to Google Container Registry (GCR).","Yes."),Y("You pass its address with --master-image-uri when you submit the job.","Yes, the one extra argument."),N("You email it to Google.","No."),N("You upload the Dockerfile to BigQuery.","No.")]},
  {q:"When does a custom container in the cloud beat training on your own computer?", options:[Y("The data doesn't fit on your computer.","Yes."),Y("The data may not leave its secured place.","Yes, permissions can block a local run."),Y("You need several GPUs or several machines.","Yes."),N("The dataset has 20 rows and trains in a second.","Then just stay local.")]},
  {q:"Which are true about Google Cloud Storage?", options:[Y("Files live in buckets, and you reach them over the network.","Yes, through a REST API."),Y("You pay for the size of what you store.","Yes, pay as you go."),Y("It suits serverless environments.","Yes."),N("Your code sees it as a local disk.","That's a persistent disk.")]},
  {q:"Which are true about persistent disks?", options:[Y("They look like a local file system to your code.","Yes, so existing work moves over easily."),Y("The data is spread over many drives, so reading and writing go in parallel.","Yes."),Y("A larger disk is faster, up to a limit.","Yes."),N("They only work with one file at a time.","No.")]},
  {q:"Which are true about local SSDs?", options:[Y("They sit in the same machine as the computing power.","Yes, that's why they're fast."),Y("They give the highest performance of the three.","Yes."),Y("They come in steps of 375 GB.","Yes."),N("They're the best choice for every job.","Only when you really need that speed.")]},
  {q:"What do regional persistent disks offer?", options:[Y("If one zone fails, you can switch to a second zone.","Yes, high availability."),Y("They come as standard and as SSD.","Yes."),N("Free storage.","No."),N("A copy on every continent.","Two zones in one region.")]}
],
};
})();
