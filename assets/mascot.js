/* Model School · the mascots, drawn in code so they can blink, look around and change face.
   Gewichtje ("little weight") is the course mascot. Wiekje ("little sail", Molenwatt's windmill) and
   Gevelje ("little gable", Grachtenbank's canal house) bring the problems. */
(function(){
/* Static Gewichtje, reused with <use href="#gw-shape"> for small decorative copies (logo). */
window.MS_MASCOT = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<g id="gw-shape">' +
  '<path d="M33 34 C33 12 67 12 67 34" fill="none" stroke="#a8741c" stroke-width="9" stroke-linecap="round"/>' +
  '<path d="M33 34 C33 12 67 12 67 34" fill="none" stroke="#e9b44c" stroke-width="5" stroke-linecap="round"/>' +
  '<path d="M22 50 C22 34 34 30 50 30 C66 30 78 34 78 50 L82 84 C82 90 78 92 72 92 L28 92 C22 92 18 90 18 84 Z" fill="#e9b44c" stroke="#a8741c" stroke-width="3"/>' +
  '<ellipse cx="38" cy="58" rx="4.2" ry="5.2" fill="#2b2b3a"/><ellipse cx="62" cy="58" rx="4.2" ry="5.2" fill="#2b2b3a"/>' +
  '<circle cx="39.5" cy="56" r="1.4" fill="#fff"/><circle cx="63.5" cy="56" r="1.4" fill="#fff"/>' +
  '<ellipse cx="30" cy="68" rx="5" ry="3" fill="#f08a5d" opacity=".55"/><ellipse cx="70" cy="68" rx="5" ry="3" fill="#f08a5d" opacity=".55"/>' +
  '<path d="M42 70 Q50 78 58 70" fill="none" stroke="#2b2b3a" stroke-width="3" stroke-linecap="round"/>' +
  '<text x="50" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#a8741c" font-family="Segoe UI,system-ui,sans-serif">g</text>' +
  '</g></defs></svg>';

const D = "#2b2b3a";
function attrs(size, cls, label){
  return 'width="'+size+'" height="'+size+'" viewBox="0 0 100 100" class="'+cls+'" '+(label ? 'role="img" aria-label="'+label+'"' : 'aria-hidden="true"');
}
/* Live Gewichtje: data-mood = happy | think | wow | worry */
window.MS_GW = function(size, cls, label){
  const delay = (Math.random()*4).toFixed(2);
  return '<svg '+attrs(size, "gw-live "+(cls||""), label)+' data-mood="happy" style="--bd:'+delay+'s">' +
    '<g class="gw-handle"><path d="M33 34 C33 12 67 12 67 34" fill="none" stroke="#a8741c" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M33 34 C33 12 67 12 67 34" fill="none" stroke="#e9b44c" stroke-width="5" stroke-linecap="round"/></g>' +
    '<path d="M22 50 C22 34 34 30 50 30 C66 30 78 34 78 50 L82 84 C82 90 78 92 72 92 L28 92 C22 92 18 90 18 84 Z" fill="#e9b44c" stroke="#a8741c" stroke-width="3"/>' +
    '<g class="brows"><path class="b-worry" d="M31 51 Q37 46 43 46 M69 51 Q63 46 57 46" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path class="b-think" d="M32 49 Q38 45 44 48" fill="none" stroke="'+D+'" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<g class="pupils"><ellipse cx="38" cy="58" rx="4.2" ry="5.2" fill="'+D+'"/><ellipse cx="62" cy="58" rx="4.2" ry="5.2" fill="'+D+'"/>' +
    '<circle cx="39.5" cy="56" r="1.4" fill="#fff"/><circle cx="63.5" cy="56" r="1.4" fill="#fff"/></g>' +
    '<g class="lids"><ellipse cx="38" cy="58" rx="5.6" ry="6.6" fill="#e9b44c"/><ellipse cx="62" cy="58" rx="5.6" ry="6.6" fill="#e9b44c"/></g>' +
    '<ellipse cx="30" cy="68" rx="5" ry="3" fill="#f08a5d" opacity=".55"/><ellipse cx="70" cy="68" rx="5" ry="3" fill="#f08a5d" opacity=".55"/>' +
    '<path class="m m-happy" d="M42 70 Q50 78 58 70" fill="none" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="m m-think" d="M44 73 Q50 71 56 72" fill="none" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse class="m m-wow" cx="50" cy="73" rx="4" ry="5" fill="'+D+'"/>' +
    '<path class="m m-worry" d="M42 75 Q50 68 58 75" fill="none" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="50" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#a8741c" font-family="Segoe UI,system-ui,sans-serif">g</text></svg>';
};
/* Wiekje, Molenwatt's windmill */
window.MS_WIEK = function(size, cls){
  const blade = r => '<g transform="rotate('+r+' 50 36)"><rect x="48.5" y="3" width="3" height="33" fill="#7a5a32"/><rect x="51.5" y="5" width="9" height="26" rx="1.5" fill="#fffaf0" stroke="#7a5a32" stroke-width="1.5"/>'+
    '<path d="M51.5 13.5 H60.5 M51.5 22 H60.5" stroke="#7a5a32" stroke-width="1"/></g>';
  return '<svg '+attrs(size, "wiek-live "+(cls||""), "Wiekje, Molenwatt's little windmill")+' style="--bd:'+(Math.random()*4).toFixed(2)+'s">' +
    '<path d="M38 46 L62 46 L69 95 L31 95 Z" fill="#f3e6c8" stroke="#7a5a32" stroke-width="2.5"/>' +
    '<path d="M34 48 L50 31 L66 48 Z" fill="#5f7d4e" stroke="#3f5a33" stroke-width="2"/>' +
    '<rect x="45" y="82" width="10" height="13" rx="5" fill="#7a5a32"/>' +
    '<g class="pupils"><circle cx="44" cy="63" r="3.4" fill="'+D+'"/><circle cx="56" cy="63" r="3.4" fill="'+D+'"/><circle cx="45" cy="62" r="1.1" fill="#fff"/><circle cx="57" cy="62" r="1.1" fill="#fff"/></g>' +
    '<g class="lids"><circle cx="44" cy="63" r="4.4" fill="#f3e6c8"/><circle cx="56" cy="63" r="4.4" fill="#f3e6c8"/></g>' +
    '<ellipse cx="39" cy="70" rx="3.2" ry="2" fill="#f08a5d" opacity=".5"/><ellipse cx="61" cy="70" rx="3.2" ry="2" fill="#f08a5d" opacity=".5"/>' +
    '<path class="mouth" d="M45 71 Q50 76 55 71" fill="none" stroke="'+D+'" stroke-width="2.4" stroke-linecap="round"/>' +
    '<g class="sails">'+blade(0)+blade(90)+blade(180)+blade(270)+'</g><circle cx="50" cy="36" r="3.6" fill="#5f7d4e" stroke="#3f5a33" stroke-width="1.5"/></svg>';
};
/* Gevelje, Grachtenbank's canal house */
window.MS_GEVEL = function(size, cls){
  return '<svg '+attrs(size, "gevel-live "+(cls||""), "Gevelje, Grachtenbank's little canal house")+' style="--bd:'+(Math.random()*4).toFixed(2)+'s">' +
    '<path d="M24 95 L24 42 Q24 33 33 31 L35 22 Q50 6 65 22 L67 31 Q76 33 76 42 L76 95 Z" fill="#b5543c" stroke="#7a3424" stroke-width="2.5"/>' +
    '<path d="M35 22 Q50 9 65 22" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>' +
    '<rect x="46.5" y="12" width="7" height="4" fill="#4a2a18"/><path d="M50 16 V22" stroke="#4a2a18" stroke-width="1.2"/>' +
    '<rect x="44" y="24" width="12" height="9" rx="4" fill="#fffaf0" stroke="#7a3424" stroke-width="1.5"/>' +
    '<rect x="31" y="43" width="15" height="17" rx="2" fill="#fffaf0" stroke="#7a3424" stroke-width="2"/><rect x="54" y="43" width="15" height="17" rx="2" fill="#fffaf0" stroke="#7a3424" stroke-width="2"/>' +
    '<g class="pupils"><circle cx="38.5" cy="52" r="3.6" fill="'+D+'"/><circle cx="61.5" cy="52" r="3.6" fill="'+D+'"/><circle cx="39.6" cy="50.8" r="1.1" fill="#fff"/><circle cx="62.6" cy="50.8" r="1.1" fill="#fff"/></g>' +
    '<g class="lids"><rect x="32" y="44" width="13" height="15" fill="#e9d9c0"/><rect x="55" y="44" width="13" height="15" fill="#e9d9c0"/></g>' +
    '<g class="mouth"><path d="M42 95 L42 80 Q50 71 58 80 L58 95 Z" fill="#3a2416"/><circle cx="55" cy="87" r="1.2" fill="#e9b44c"/></g>' +
    '<rect x="38" y="93" width="24" height="3" fill="#7a3424"/></svg>';
};
})();

/* ---------- Little people for charts (v1.16): honest customers and a fraudster, drawn around (0,0), about 26 wide and 34 high ----------
   MS_PERSON(i, mood): i picks the looks, mood "ok" or "worry". MS_FRAUD(): hood and mask. Both return an SVG <g>. */
(function(){
  const LOOKS = [["#f2c9a0","#5b3a1e","#1f7a6f",0],["#8d5a3b","#1d1512","#d9772b",1],["#f7d9bd","#c9892f","#6f4fb0",2],["#c98d63","#2b1d16","#2f6fb5",0],["#f2c9a0","#9a9a9a","#4a7d2c",3],["#6e4429","#120d0b","#a8456b",2],["#f7d9bd","#8a3f1d","#3d5a80",1]];
  const HAIR = [
    c => '<path d="M-8-5a8 8 0 0 1 16 0q-3-4-8-4t-8 4z" fill="'+c+'"/>',
    c => '<circle cy="-11" r="4.5" fill="'+c+'"/><path d="M-8-4a8 8 0 0 1 16 0q-4-3-8-3t-8 3z" fill="'+c+'"/>',
    c => '<path d="M-9 4V-5a9 9 0 0 1 18 0V4H6V-5H-6V4z" fill="'+c+'"/>',
    c => '<path d="M-8-3q-1-5 2-7l2 2 4-2 4 2 2-2q3 2 2 7l-2-3H-6z" fill="'+c+'"/>'];
  window.MS_PERSON = function(i, mood){
    const L = LOOKS[i % LOOKS.length], sad = mood === "worry";
    return '<path d="M-12 18v-3a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v3z" fill="'+L[2]+'"/><circle cy="-2" r="8" fill="'+L[0]+'"/>'+HAIR[L[3]](L[1])+
      '<circle cx="-3" cy="-2" r="1.1" fill="#1d1512"/><circle cx="3" cy="-2" r="1.1" fill="#1d1512"/><path d="'+(sad ? 'M-3 3.6q3-3 6 0' : 'M-3 1.6q3 3.4 6 0')+'" fill="none" stroke="#1d1512" stroke-width="1.1" stroke-linecap="round"/>';
  };
  window.MS_FRAUD = function(){
    return '<path d="M-12 18v-3a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v3z" fill="#3a3346"/><path d="M-10 6V-3a10 10 0 0 1 20 0V6q-10 6-20 0z" fill="#3a3346"/><circle cy="-1" r="7" fill="#e9bd97"/><path d="M-7.2-4.5h14.4v4.6q-3 1.6-5.4 0L0-1-1.8 .1q-2.400 1.600-5.400 0z" fill="#17131f"/><ellipse cx="-3.300" cy="-2.300" rx="1.700" ry="1.200" fill="#fff"/><ellipse cx="3.300" cy="-2.300" rx="1.700" ry="1.200" fill="#fff"/><path d="M-2 3.400q3 1 4.200-1.200" fill="none" stroke="#17131f" stroke-width="1.100" stroke-linecap="round"/>';
  };
  window.MS_STOPSIGN = '<path d="M-2.900-7h5.800L7-2.900v5.800L2.900 7h-5.800L-7 2.900v-5.800z" fill="#c8323c" stroke="#fff" stroke-width="1.400"/><path d="M-3.600 0h7.200" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>';
})();
