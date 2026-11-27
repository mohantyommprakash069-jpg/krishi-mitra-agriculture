
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CROPS=[
["Rice (paddy)",["alluvial","laterite","black"],["Kharif"],["irr","rain"],[5.5,7],"Needs standing water or reliable rain."],
["Wheat",["alluvial","black"],["Rabi"],["irr"],[6,7.5],"Needs cool winter and 3-5 irrigations."],
["Maize",["alluvial","red","sandy"],["Kharif","Rabi","Summer"],["irr","rain"],[5.8,7.5],"Avoid waterlogging."],
["Cotton",["black"],["Kharif"],["irr","rain"],[6,8],"Deep, well-drained black soil suits it."],
["Soybean",["black","alluvial"],["Kharif"],["rain","irr"],[6,7.5],"Needs well-drained soil."],
["Groundnut",["red","sandy","laterite"],["Kharif","Rabi","Summer"],["rain","irr","low"],[6,7],"Light, loose soil helps pod development."],
["Pearl millet (bajra)",["sandy","red"],["Kharif"],["low","rain"],[6.5,8],"Very drought tolerant."],
["Finger millet (ragi)",["red","laterite"],["Kharif"],["rain","low"],[5,7.5],"Hardy; suits poorer soils."],
["Sorghum (jowar)",["black","red"],["Kharif","Rabi"],["rain","low"],[6,8],"Good for dry regions."],
["Chickpea (gram)",["black","alluvial","red"],["Rabi"],["rain","low","irr"],[6,8],"Needs 1-2 light irrigations; avoid excess water."],
["Green gram (moong)",["alluvial","red","sandy","black"],["Kharif","Summer"],["rain","low","irr"],[6,7.5],"Short duration; fixes nitrogen."],
["Black gram (urad)",["alluvial","red","laterite"],["Kharif","Rabi"],["rain","low"],[6,7.5],"Short duration pulse."],
["Pigeon pea (arhar)",["red","black","alluvial"],["Kharif"],["rain","low"],[6,7.5],"Deep rooted; tolerates dry spells."],
["Mustard",["alluvial","sandy"],["Rabi"],["low","irr"],[6,7.5],"Needs cool, dry winter weather."],
["Sesame (til)",["red","sandy","laterite"],["Kharif","Summer"],["low","rain"],[5.5,8],"Low water need."],
["Potato",["alluvial","sandy"],["Rabi"],["irr"],[5,6.5],"Needs loose soil and regular moisture."],
["Vegetables (tomato, brinjal, okra)",["alluvial","red","sandy"],["Kharif","Rabi","Summer"],["irr"],[6,7],"Need dependable irrigation and drainage."],
["Cashew",["laterite","red","sandy"],["Kharif","Rabi","Summer"],["rain","low"],[4.5,6.5],"Perennial tree crop for laterite uplands."]];
function cropRecommend(){
 const raw=document.getElementById("cropPh").value,ph=Number(raw),soil=document.getElementById("cropSoil").value;
 const season=document.getElementById("season").value,wl=document.getElementById("water").value;
 if(raw===""||ph<0||ph>14){alert("Enter a valid soil pH between 0 and 14.");return;}
 const w={"Good irrigation":"irr","Rainfed":"rain","Limited water":"low"}[wl];
 const list=CROPS.map(c=>{let sc=0,why=[];
  if(!c[2].includes(season))return null;sc+=3;why.push("suits "+season);
  if(c[1].includes(soil)){sc+=3;why.push("good on "+soil+" soil");}
  const wi=c[3].indexOf(w);if(wi===-1)return null;sc+=wi===0?3:2;why.push("fits "+wl.toLowerCase());
  if(ph>=c[4][0]&&ph<=c[4][1]){sc+=2;why.push("pH in range");}else if(ph>=c[4][0]-.7&&ph<=c[4][1]+.7){sc+=1;why.push("pH slightly off ("+c[4][0]+"-"+c[4][1]+" ideal)");}else why.push("pH outside "+c[4][0]+"-"+c[4][1]+" ideal");
  return {n:c[0],sc,why,note:c[5],soilOk:c[1].includes(soil)};}).filter(x=>x&&x.soilOk).sort((a,b)=>b.sc-a.sc).slice(0,6);
 const out=document.getElementById("cropOutput");
 if(!list.length){out.innerHTML="No strong match for this combination. Try a different season or consult your local KVK.";return;}
 out.innerHTML="<b>Best matches for "+esc(soil)+" soil, "+esc(season)+", "+esc(wl.toLowerCase())+", pH "+ph+":</b>"+list.map((c,i)=>`<div class="crop-line"><b>${i+1}. ${esc(c.n)}</b> <span class="tag">score ${c.sc}/11</span><small>${esc(c.why.join(" · "))}. ${esc(c.note)}</small></div>`).join("")+"<br>Indicative only. Confirm variety and sowing window with a soil test and your local agriculture office.";
}
function pestInfo(){
 const key=document.getElementById("pestSelect").value;
 const data={
 stem:["Rice stem borer","Dead hearts in young crop, white ears at later stages, and bore holes in stems.","Monitor regularly, conserve natural enemies, remove heavily affected residues where advised, and follow local IPM recommendations."],
 aphid:["Aphids","Clusters of small insects on tender shoots or leaf undersides, sticky honeydew and curled leaves.","Monitor colonies, conserve ladybird beetles and lacewings, and use approved controls only when thresholds and local guidance support action."],
 whitefly:["Whitefly","Tiny white adults fly up when plants are disturbed; nymphs feed under leaves and may spread viruses.","Use yellow sticky traps for monitoring, remove heavily infested weeds, conserve beneficial insects and seek crop-specific advice."],
 leaf:["Leaf folder","Leaves are folded or rolled and scraped from inside, leaving whitish streaks.","Scout folded leaves and larval activity; use locally recommended cultural and biological controls."],
 locust:["Locust","Large groups of mobile insects chew leaves and can rapidly defoliate crops.","Report swarms promptly to local agriculture authorities and follow official outbreak instructions."]
 };
 const d=data[key];document.getElementById("pestOutput").innerHTML=`<b>${d[0]}</b><br><b>Common signs:</b> ${d[1]}<br><b>Management:</b> ${d[2]}<br><br><b>Safety:</b> No pesticide product or dose is prescribed here. Use only registered products according to the label and advice from an agriculture professional.`;
}
function soilCheck(){
 const p=document.getElementById("soilPhInput").value,m=document.getElementById("moistureInput").value,c=document.getElementById("fertCrop").value;
 const ph=Number(p),mo=Number(m);if(p===""||m===""||ph<0||ph>14||mo<0||mo>100){alert("Enter valid pH (0–14) and moisture (0–100%).");return;}
 let phText=ph<5.5?"Acidic reading. Ask for a soil test to assess lime requirement and crop suitability.":ph>7.5?"Alkaline reading. Check nutrient availability with a laboratory soil test.":"Within a commonly suitable range for many crops, but crop-specific needs differ.";
 let moistureText=mo<20?"Low meter reading; check root-zone moisture and crop water needs.":mo>80?"High reading; check drainage and avoid waterlogging.":"Moderate meter reading; compare with crop and soil-specific moisture targets.";
 document.getElementById("soilOutput").innerHTML=`<b>Crop selected:</b> ${c}<br><b>pH:</b> ${ph} — ${phText}<br><b>Moisture:</b> ${mo}% — ${moistureText}<br><br>For fertilizer quantity, use a current soil-test report and the official crop recommendation for your district.`;
}
// Camera workflow: browser camera permission is required; localhost or HTTPS works best.
let cameraStream=null, capturedBlob=null;
const video=document.getElementById("cameraVideo"), preview=document.getElementById("leafPreview");
const placeholder=document.getElementById("cameraPlaceholder");
function showPreview(src){if(preview){preview.src=src;preview.style.display="block";video.style.display="none";placeholder.style.display="none";}}
function stopCamera(){if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null;}if(video)video.style.display="none";const c=document.getElementById("capturePhoto"),x=document.getElementById("stopCamera");if(c)c.disabled=true;if(x)x.disabled=true;if(preview&&!preview.src&&placeholder)placeholder.style.display="grid";}
const startBtn=document.getElementById("startCamera");
if(startBtn){
 startBtn.addEventListener("click",async()=>{
  try{
   if(!navigator.mediaDevices?.getUserMedia) throw new Error("Camera access is not available. Open this page on localhost or HTTPS in a supported browser.");
   cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
   video.srcObject=cameraStream;video.style.display="block";preview.style.display="none";placeholder.style.display="none";
   document.getElementById("capturePhoto").disabled=false;document.getElementById("stopCamera").disabled=false;
  }catch(err){document.getElementById("scanOutput").textContent=err.message||"Camera permission was denied. You can upload a photo instead.";}
 });
 document.getElementById("capturePhoto").addEventListener("click",()=>{
  if(!cameraStream||!video.videoWidth)return;
  const canvas=document.createElement("canvas");canvas.width=video.videoWidth;canvas.height=video.videoHeight;
  canvas.getContext("2d").drawImage(video,0,0);canvas.toBlob(blob=>{capturedBlob=blob;showPreview(URL.createObjectURL(blob));document.getElementById("scanOutput").textContent="Photo captured. Select “Prepare image for analysis” to continue.";});
 });
 document.getElementById("stopCamera").addEventListener("click",stopCamera);
 document.getElementById("leafFile").addEventListener("change",e=>{
  const file=e.target.files[0];if(!file)return;if(!file.type.startsWith("image/")){alert("Choose an image file.");return;}
  capturedBlob=file;showPreview(URL.createObjectURL(file));document.getElementById("scanOutput").textContent="Image uploaded. Ready for the analysis integration.";
 });
 const DISEASE_API_URL=""; // Optional: set to your trained model endpoint (POST multipart "image", returns JSON {label, confidence})
 document.getElementById("analyzeLeaf").addEventListener("click",async()=>{
  const out=document.getElementById("scanOutput");
  if(!capturedBlob){out.textContent="Please open the camera and capture a photo, or upload an image first.";return;}
  if(!DISEASE_API_URL){
   out.textContent="Analysing colours…";
   try{const st=await leafStats(capturedBlob);
    const bar=(l,v,c)=>`<div class="leaf-bar"><span style="width:110px">${l}</span><i style="width:${Math.max(v*2,2)}px;background:${c}"></i>${v}%</div>`;
    const sick=st.yellow+st.brown;let msg=sick<8?"Mostly healthy-looking green. Keep scouting regularly.":sick<25?"Some yellowing/browning. Check water, nutrients and look for spots or pests.":"Large yellow/brown area. Check the symptom checker below and consult your agriculture officer.";
    out.innerHTML="<b>Leaf colour analysis (works offline)</b><div class='leaf-bars'>"+bar("Healthy green",st.green,"#4c9a5b")+bar("Yellowing",st.yellow,"#e0b92f")+bar("Brown/dry",st.brown,"#9a6b3c")+"</div>"+msg+"<br><br><small>This measures colour only. It cannot name a disease. Use the symptom checker or a trained model (DISEASE_API_URL) for diagnosis.</small>";
   }catch(e){out.textContent="Could not analyse this image. Try another photo.";}
   return;}
  out.textContent="Analysing…";
  try{const fd=new FormData();fd.append("image",capturedBlob,"leaf.jpg");const r=await fetch(DISEASE_API_URL,{method:"POST",body:fd});if(!r.ok)throw 0;const d=await r.json();
   out.innerHTML="<b>Possible issue: "+esc(d.label)+"</b>"+(d.confidence!=null?" ("+Math.round(d.confidence*100)+"% confidence)":"")+"<br>This is a model suggestion, not a diagnosis. Confirm with an agriculture expert before treating.";}
  catch(e){out.textContent="Could not reach the analysis service. Try again later.";}
 });
}
window.addEventListener("beforeunload",stopCamera);

function symptomCheck(){
 const D={
 blast:["Rice blast (fungal)","Avoid excess nitrogen, keep field clean, use resistant varieties, and ask your agriculture officer about a registered fungicide if it spreads."],
 rust:["Rust (fungal)","Remove badly affected leaves, avoid overhead irrigation, use resistant varieties and get label-based fungicide advice locally."],
 mildew:["Powdery mildew (fungal)","Improve air flow and spacing, avoid excess nitrogen, remove infected parts; seek local advice on approved products."],
 blight:["Late blight (fungal-like, favoured by cool humid weather)","Spreads fast. Remove infected plants, avoid wet foliage, and contact your KVK quickly for a crop-specific plan."],
 bacterial:["Bacterial leaf blight","Drain excess water, avoid heavy nitrogen, use clean certified seed and resistant varieties. Fungicides do not control bacteria."],
 viral:["Viral disease (often spread by whitefly, aphids, or hoppers)","Remove infected plants early, control weeds and insect vectors, use virus-free seed or seedlings."],
 scorch:["Leaf scorch or stress","Often water, heat, salt or nutrient stress, though disease is possible. Check irrigation and soil test before applying anything."]};
 const d=D[document.getElementById("symSelect").value];
 document.getElementById("symOutput").innerHTML="<b>Possible cause:</b> "+d[0]+"<br><b>General steps:</b> "+d[1]+"<br><br>Several problems look alike. Do not choose or dose a pesticide from symptoms alone; confirm with your local agriculture officer.";
}

const WX_TIPS=p=>p>=60?"Rain likely: delay spraying and fertilizer, check drainage.":p>=30?"Some rain chance: plan field work for dry hours.":"Mostly dry: good for field work; check irrigation needs.";
async function showWeather(lat,lon,name){
 const out=document.getElementById("weatherOutput");
 try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=3&timezone=auto`);
  if(!r.ok)throw new Error();const w=await r.json(),c=w.current,d=w.daily;
  const days=d.time.map((t,i)=>`<div class="fc-row"><span>${new Date(t).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})}</span><span>${d.temperature_2m_max[i]}° / ${d.temperature_2m_min[i]}°</span><span>Rain ${d.precipitation_probability_max[i]}%</span></div>`).join("");
  out.innerHTML=`<h3>${esc(name)}</h3><div class="weather-cards"><div class="weather-tile"><small>Temperature</small><b>${c.temperature_2m}°C</b></div><div class="weather-tile"><small>Humidity</small><b>${c.relative_humidity_2m}%</b></div><div class="weather-tile"><small>Wind speed</small><b>${c.wind_speed_10m} km/h</b></div><div class="weather-tile"><small>Precipitation now</small><b>${c.precipitation} mm</b></div></div><h3 style="margin-top:16px">3-day outlook</h3>${days}<p class="muted"><b>Farm tip:</b> ${WX_TIPS(d.precipitation_probability_max[0])}</p>`;
 }catch(e){out.textContent="Could not load weather. Check your internet connection and try again.";}
}
async function loadWeather(){
 const city=document.getElementById("weatherCity").value.trim(),out=document.getElementById("weatherOutput");
 if(!city){alert("Enter a city or district.");return;}out.textContent="Loading weather…";
 try{const g=await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=1&language=en&format=json");
  if(!g.ok)throw new Error();const geo=await g.json();if(!geo.results?.length){out.textContent="Location not found. Try another spelling.";return;}
  const l=geo.results[0];showWeather(l.latitude,l.longitude,l.name+(l.admin1?", "+l.admin1:""));
 }catch(e){out.textContent="Could not look up that location. Check your connection.";}
}
function useMyLocation(){
 const out=document.getElementById("weatherOutput");
 if(!navigator.geolocation){out.textContent="Location is not available in this browser.";return;}
 out.textContent="Finding your location…";
 navigator.geolocation.getCurrentPosition(p=>showWeather(p.coords.latitude,p.coords.longitude,"Your location"),()=>{out.textContent="Location permission denied. Type your town instead.";});
}

try{const k=localStorage.getItem("km_mkt_key");if(k)document.getElementById("mktKey").value=k;}catch(e){}
async function loadMarket(){
 const key=document.getElementById("mktKey").value.trim(),st=document.getElementById("mktState").value.trim(),cm=document.getElementById("mktComm").value.trim(),mk=document.getElementById("mktMarket").value.trim(),out=document.getElementById("mktOut");
 if(!key){alert("Paste your data.gov.in API key first.");return;}
 try{localStorage.setItem("km_mkt_key",key);}catch(e){}
 let u="https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?format=json&limit=25&api-key="+encodeURIComponent(key);
 if(st)u+="&filters[state]="+encodeURIComponent(st);if(cm)u+="&filters[commodity]="+encodeURIComponent(cm);if(mk)u+="&filters[market]="+encodeURIComponent(mk);
 out.textContent="Fetching prices…";
 try{const r=await fetch(u);if(!r.ok)throw new Error("Request failed ("+r.status+"). Check your API key.");const d=await r.json(),rec=d.records||[];
  if(!rec.length){out.textContent="No records found. Check spelling (e.g. Rice, Potato) or try without the market.";return;}
  out.innerHTML=`<div class="table-wrap"><table class="data-table"><tr><th>Market</th><th>Commodity</th><th>Variety</th><th>Date</th><th>Min</th><th>Max</th><th>Modal</th></tr>${rec.map(x=>`<tr><td>${esc(x.market)}, ${esc(x.district)}</td><td>${esc(x.commodity)}</td><td>${esc(x.variety)}</td><td>${esc(x.arrival_date)}</td><td>${esc(x.min_price)}</td><td>${esc(x.max_price)}</td><td>${esc(x.modal_price)}</td></tr>`).join("")}</table></div><p class="muted">₹ per quintal. Source: data.gov.in (Agmarknet). Confirm with your mandi before selling.</p>`;
 }catch(e){out.textContent=e.message||"Could not fetch prices. Check your key and connection.";}
}


async function leafStats(blob){
 const bmp=await createImageBitmap(blob),c=document.createElement("canvas"),W=120,H=Math.max(1,Math.round(120*bmp.height/bmp.width));c.width=W;c.height=H;
 const x=c.getContext("2d");x.drawImage(bmp,0,0,W,H);const d=x.getImageData(0,0,W,H).data;let g=0,y=0,b=0,n=0;
 for(let k=0;k<d.length;k+=4){const r=d[k]/255,gg=d[k+1]/255,bl=d[k+2]/255,mx=Math.max(r,gg,bl),mn=Math.min(r,gg,bl),v=mx,s=mx?(mx-mn)/mx:0;if(s<.22||v<.15)continue;
  let h=0;const df=mx-mn;if(mx===r)h=((gg-bl)/df+6)%6;else if(mx===gg)h=(bl-r)/df+2;else h=(r-gg)/df+4;h*=60;
  n++;if(h>=65&&h<=170)g++;else if(h>=40&&h<65)y++;else if(h>=10&&h<40)b++;}
 if(n<50)throw new Error("no leaf");const p=v=>Math.round(v*100/n);return {green:p(g),yellow:p(y),brown:p(b)};
}
const SAMPLE=[["Cuttack","Cuttack","Rice","Swarna",2180,2320,2250],["Bhubaneswar","Khordha","Rice","Common",2150,2300,2220],["Cuttack","Cuttack","Potato","Jyoti",1500,1900,1700],["Bhubaneswar","Khordha","Potato","Jyoti",1550,1950,1750],["Cuttack","Cuttack","Tomato","Local",1800,3200,2500],["Bhubaneswar","Khordha","Tomato","Hybrid",2000,3500,2800],["Berhampur","Ganjam","Onion","Red",1400,2200,1800],["Sambalpur","Sambalpur","Maize","Yellow",1950,2150,2050],["Balasore","Balasore","Groundnut","Bold",5400,6200,5800],["Bhubaneswar","Khordha","Brinjal","Round",1600,2600,2100],["Cuttack","Cuttack","Green Gram","Local",6800,7600,7200],["Sambalpur","Sambalpur","Rice","Common",2100,2260,2180]];
function demoMarket(){
 const cm=document.getElementById("mktComm").value.trim().toLowerCase(),out=document.getElementById("mktOut");
 const rows=SAMPLE.filter(r=>!cm||r[2].toLowerCase().includes(cm));
 if(!rows.length){out.textContent="No sample data for that crop. Try Rice, Potato, Tomato, Onion, Maize, Groundnut, Brinjal or Green Gram.";return;}
 out.innerHTML=`<div class="warning-note">DEMO DATA: illustrative sample numbers, not real prices.</div><div class="table-wrap"><table class="data-table"><tr><th>Market</th><th>Commodity</th><th>Variety</th><th>Min</th><th>Max</th><th>Modal</th></tr>${rows.map(r=>`<tr><td>${r[0]}, ${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td></tr>`).join("")}</table></div><p class="muted">₹ per quintal (sample). Add a data.gov.in key and use "Fetch prices" for live data.</p>`;
}
