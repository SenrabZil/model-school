/* Model School · set-up wizards (v1.11). Loads after interact.js. Used by Lesson 10a and the workflow page. */
(function(){
"use strict";
const MS = window.MS, B = "molenwatt-blades", LAB = [["fine","Fine"],["worn_edge","Worn edge"],["crack","Crack"]];
const MIN = 5;                                                   /* minutes of film per label (made up) */
const per = s => (s.fps || 0)*MIN*60;
const ico = (n, old) => MS.icon ? MS.icon(n) : old;                /* the page may not load icons.js */
const T = e => e === "exam";
MS.WIZ = {};
/* AutoML Vision part 1: get labelled photos ready for training */
MS.WIZ.photos = {
  eras:[{id:"today", t:"Today"},{id:"exam", t:"In the exam"}],
  steps:[
    {id:"src", name:"Photos", q:"Wiekje needs lots of labelled photos of turbine blades. How do you get them quickly?", opts:[
      {t:"Take ten photos of each kind", no:true, e:"Ten per label is the least that today's service accepts. A model learns far more from hundreds."},
      {t:"Film each kind of blade, then cut the film into photos", v:"film", e:"One film per label gives hundreds of photos, already labelled."},
      {t:"Download blade photos from the web", no:true, e:"Nobody has labelled those, and they aren't Molenwatt's blades."}]},
    {id:"fps", name:"Cut", q:"Each film lasts "+MIN+" minutes. How many photos per second do you keep?", opts:[
      {t:"1 a second", v:1, e:"300 photos per label. The course material asks for hundreds, so that's enough to start."},
      {t:"2 a second", v:2, e:"600 photos per label. Comfortable."},
      {t:"5 a second", v:5, e:"1,500 per label. Lots, but photos taken so close together look almost the same."}]},
    {id:"dir", name:"Folders", q:"How do you keep the labels and the photos together?", opts:[
      {t:"One folder per label", v:"label", e:"The folder name is the label. Easy to manage, and hard to mix up."},
      {t:"All photos in one folder", no:true, e:"Then you'd have to write down every label by hand."}]},
    {id:"up", name:"Upload", q:"Predict: which line sends the folders to Cloud Storage?", code:true, opts:e => T(e) ? [
        {t:"pip install blades", no:true, e:"That installs a Python package."},
        {t:"gsutil -m cp -r blades/* gs://"+B+"/", v:1, e:"cp copies, -r takes the folders too, and -m copies many files at once."},
        {t:"bq load blades", no:true, e:"That's for BigQuery tables."}] : [
        {t:"pip install blades", no:true, e:"That installs a Python package."},
        {t:"gcloud storage cp --recursive blades/* gs://"+B+"/", v:1, e:"cp copies, and --recursive takes the folders too."},
        {t:"bq load blades", no:true, e:"That's for BigQuery tables."}]},
    {id:"list", name:"List", q:"AutoML can't guess which photo has which label. What do you give it?", opts:[
      {t:"A list: one row per photo, with its path and its label", v:1, e:"That's the CSV file."},
      {t:"An email that explains the folders", no:true, e:"The service reads files, not explanations."}]},
    {id:"csv", name:"Save", q:"How should that list be saved?", opts:[
      {t:"With a header row and row numbers", no:true, e:"AutoML would read those as extra data. It wants two plain columns."},
      {t:"No header row, no row numbers", v:1, e:"Just the path and the label on every row."}]}
  ],
  build:function(s, e){
    const x = T(e), n = per(s) || 0;
    return [
      {s:"src", w:"Make one folder for each kind of blade.", c:"mkdir -p blades/fine blades/worn_edge blades/crack", n:"mkdir makes folders. The three names become the three labels."},
      {s:"fps", w:"Cut each film into photos, <b>"+s.fps+" every second</b>: "+n.toLocaleString("en-GB")+" per label.", c:LAB.map(l => "ffmpeg -i "+l[0]+".mp4 -vf fps="+s.fps+" blades/"+l[0]+"/IMG_%04d.jpg").join("\n"), n:"ffmpeg is a free video tool. fps is the number of photos per second. %04d numbers them 0001, 0002 and so on."},
      {s:"dir", w:"Make a place in the cloud for them.", c:x ? "gsutil mb gs://"+B : "gcloud storage buckets create gs://"+B+" \\\n    --location=europe-west4", n:x ? "mb means make bucket. A bucket is a folder in Cloud Storage." : "A bucket is a folder in Cloud Storage. europe-west4 is Google's region in the Netherlands."},
      {s:"up", w:"Upload the folders, one per label.", c:x ? "gsutil -m cp -r blades/* gs://"+B+"/" : "gcloud storage cp --recursive blades/* gs://"+B+"/", n:x ? "Learn this one: the exam uses gsutil. The folder structure is copied as it is." : "gsutil still works, but Google now recommends gcloud storage."},
      {s:"list", w:x ? "In a notebook, make a dictionary: each label with its list of photos." : "In Python, go through every photo and take its label from its folder.",
        c:x ? 'import os\nimport pandas as pd\n\nphotos = {}\nfor label in os.listdir("blades"):\n    photos[label] = os.listdir("blades/" + label)' : 'from pathlib import Path\nimport pandas as pd\n\nrows = []\nfor photo in Path("blades").glob("*/*.jpg"):\n    label = photo.parent.name\n    rows.append([f"gs://'+B+'/{label}/{photo.name}", label])',
        n:x ? "The material does this in a Jupyter notebook with pandas." : "glob finds files by pattern. */*.jpg means: every photo in every folder."}
    ].concat(x ? [{s:"list", w:"Pair every photo's full path with its label.", c:'rows = []\nfor label, files in photos.items():\n    for f in files:\n        rows.append(["gs://'+B+'/" + label + "/" + f, label])', n:"A loop inside a loop: for each label, for each of its photos."}] : [], [
      {s:"csv", w:"Save the list with no header row and no row numbers.", c:'pd.DataFrame(rows).to_csv("blades.csv", index=False, header=False)', n:"index=False leaves out the row numbers. header=False leaves out the column names."},
      {s:"csv", w:"Upload the list too.", c:(x ? "gsutil cp" : "gcloud storage cp")+" blades.csv gs://"+B+"/", n:"AutoML reads this file first, and finds every photo through it."}]);
  },
  pic:function(s){
    const n = per(s), step = (on, ic, t, d) => '<li class="'+(on ? "on" : "")+'"><span aria-hidden="true">'+ic+'</span><b>'+t+'</b><small>'+(on ? d : "not yet")+'</small></li>';
    return '<ol class="wz-pic">'+step(s.src, ico("film", "🎥"), "3 films", "one per label")+step(s.fps, ico("picture", "🖼️"), n ? (n*3).toLocaleString("en-GB")+" photos" : "Photos", (s.fps || "")+" a second")+step(s.dir, ico("folder", "🗂️"), "3 folders", "fine, worn_edge, crack")+step(s.up, ico("bucket", "☁️"), "Bucket", "gs://"+B)+step(s.csv, ico("label", "📄"), "The list", "path and label")+'</ol>';
  },
  end:function(s, e){
    const n = per(s);
    return '<div class="wz-dry"><b>Dry run</b> <span class="small">(simulated: nothing was sent)</span><p>'+(n*3).toLocaleString("en-GB")+' photos in 3 folders, and a list that starts like this:</p><pre>'+LAB.map(l => "gs://"+B+"/"+l[0]+"/IMG_0001.jpg,"+l[0]).join("\n")+'\n…</pre></div>';
  }
};
})();
