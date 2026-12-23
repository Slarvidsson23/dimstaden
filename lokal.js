// Används bara i den fristående versionen: sparar allt i telefonens webbläsare i stället för hos Claude.
if(!window.claude){
  window.FRISTAENDE=true;const L=[],las=(c)=>{try{return JSON.parse(localStorage.getItem('dim.'+c)||'{}')}catch{return{}}},skriv=(c,o)=>{localStorage.setItem('dim.'+c,JSON.stringify(o));L.filter((l)=>l[0]===c).forEach((l)=>l[1](snap(c)))};
  const snap=(c)=>{const o=las(c);return{empty:!Object.keys(o).length,metadata:{fromCache:false},docs:Object.entries(o).map(([id,d])=>({id,data:()=>d}))}};
  const start={uppdrag:window.UPPDRAG||{}};if(!localStorage.getItem('dim.uppdrag'))try{localStorage.setItem('dim.uppdrag',JSON.stringify(start.uppdrag))}catch{}
  const db={doc:(p)=>{const[c,i]=p.split('/');return{set:async(d)=>{const o=las(c);o[i]=d;skriv(c,o)},delete:async()=>{const o=las(c);delete o[i];skriv(c,o)}}},collection:(c)=>({onSnapshot:(f)=>{L.push([c,f]);setTimeout(()=>f(snap(c)),0);return()=>{}}})};
  window.claude={use:async(k)=>k==='db'?db:null};
}
