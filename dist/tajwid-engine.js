/* Mualim Tajwid V2 — repères textuels Hafs et activité sonore indicative.
 * Ce module ne réalise pas d'alignement phonétique et ne certifie pas le tajwid. */
(function(root){
  const marks=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/;
  const vowels=/[ًٌٍَُِ]/, tanwin=/[ًٌٍ]/,hamza=/[ءأإؤئآ]/;
  const silent=u=>u&&!vowels.test(u.marks)&&!u.marks.includes('ّ');
  function units(text){
    const out=[];let word=0,gap=false;
    for(const c of String(text)){
      if(/\s/.test(c)){gap=true;continue;}
      if(c==='ـ')continue;
      if(marks.test(c)){if(out.length&&!gap)out.at(-1).marks+=c;continue;}
      if(!/[\u0621-\u064Aٱ]/.test(c))continue;
      if(gap&&out.length)word++;
      gap=false;out.push({base:c,marks:'',word});
    }return out;
  }
  function rules(text){
    const u=units(text),out=[];
    function add(name,detail,target,i){
      const x=u[i],word=u.filter(y=>y.word===x.word).map(y=>y.base+y.marks).join('');
      out.push({name,detail:detail+' · Mot '+(x.word+1)+' : '+word,target,letter:i});
    }
    function longAt(i){
      const x=u[i],p=u[i-1];
      if(x.marks.includes('ٰ'))return true;
      if(!p||p.word!==x.word||!silent(x))return false;
      return (/[اى]/.test(x.base)&&p.marks.includes('َ'))||
             (x.base==='و'&&p.marks.includes('ُ'))||
             (x.base==='ي'&&p.marks.includes('ِ'));
    }
    for(let i=0;i<u.length;i++){
      const x=u[i],next=u[i+1];let n=next;
      if(/[نم]/.test(x.base)&&x.marks.includes('ّ'))add('Ghounna avec shadda','Résonance nasale renforcée','2 temps',i);
      if(tanwin.test(x.marks)&&n&&/[اى]/.test(n.base)&&n.word===x.word&&u[i+2]?.word!==x.word)n=u[i+2];
      if(n&&((x.base==='ن'&&silent(x))||tanwin.test(x.marks))){
        const b=n.base;
        if(b==='ب')add('Iqlab','Noun ou tanwin transformé en mim caché','2 temps',i);
        else if(hamza.test(b)||/[هعحغخ]/.test(b))add('Idhhar','Noun ou tanwin clair','sans ghounna ajoutée',i);
        else if(/[لر]/.test(b)&&n.word!==x.word)add('Idgham sans ghounna','Fusion devant ل ou ر','sans ghounna',i);
        else if(/[ينمو]/.test(b)&&n.word!==x.word)add('Idgham avec ghounna','Fusion nasalisée','2 temps',i);
        else if(/[تثجدذزسشصضطظفقك]/.test(b))add('Ikhfa','Noun ou tanwin caché','2 temps',i);
        else if(x.base==='ن'&&/[يو]/.test(b)&&n.word===x.word)add('Idhhar absolu','Noun clair dans le même mot','sans fusion',i);
      }
      if(next&&x.base==='م'&&silent(x)){
        if(next.base==='ب')add('Ikhfa shafawi','Mim sakin devant ب','2 temps',i);
        else if(next.base==='م')add('Idgham shafawi','Fusion de deux mim','2 temps',i);
        else add('Idhhar shafawi','Mim sakin clair','sans ghounna ajoutée',i);
      }
      if(longAt(i)){
        if(next&&hamza.test(next.base))add(next.word===x.word?'Madd muttasil':'Madd munfasil','Voyelle longue avant hamza','4 à 5 temps (selon voie)',i);
        else if(next&&next.word===x.word&&(next.marks.includes('ّ')||next.marks.includes('ْ')))add('Madd lazim','Voyelle longue avant soukoun permanent','6 temps',i);
        else if(i===u.length-2&&next&&next.word===x.word&&!silent(next))add("Madd 'arid",'Si arrêt sur la dernière consonne','2, 4 ou 6 temps',i);
        else if(next&&next.base==='ٱ')add('Liaison à vérifier','La voyelle longue peut être élidée en liaison','selon le contexte',i);
        else add('Madd naturel','Voyelle longue','2 temps',i);
      }
      if(/[صضطظخغق]/.test(x.base))add('Lettre amplifiée','Articulation emphatique','son profond',i);
      if(/[قطبجد]/.test(x.base)&&silent(x))add('Qalqalah','Rebond de la consonne sakin','bref et net',i);
      else if(/[قطبجد]/.test(x.base)&&i===u.length-1)add('Qalqalah à l’arrêt','Rebond si arrêt sur cette consonne','bref et net',i);
    }return out;
  }
  function align(expected,heard){
    const a=Array.from(expected),b=Array.from(heard),m=a.length,n=b.length;
    const d=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
    for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    let i=m,j=n;const ops=[];
    while(i||j){
      if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){ops.push({type:a[i-1]===b[j-1]?'match':'substitute',index:i-1,expected:a[i-1],heard:b[j-1]});i--;j--;}
      else if(i&&d[i][j]===d[i-1][j]+1){ops.push({type:'delete',index:i-1,expected:a[i-1]});i--;}
      else{ops.push({type:'insert',index:i,heard:b[j-1]});j--;}
    }return {distance:d[m][n],ops:ops.reverse()};
  }
  function activity(samples,threshold=.012){
    let activeMs=0,observedMs=0,peak=0;
    for(const s of samples){const dt=Math.min(60,Math.max(0,s.dt));observedMs+=dt;peak=Math.max(peak,s.rms);if(s.rms>=threshold)activeMs+=dt;}
    return {activeMs,observedMs,peak};
  }
  root.MualimTajwid={rules,align,activity};
  if(typeof module!=='undefined'&&module.exports)module.exports=root.MualimTajwid;
})(typeof window!=='undefined'?window:globalThis);
