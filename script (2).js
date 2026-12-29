// Sample data: replace with real, verified clinics. phone:"" hides the call button.
const clinics=[
{n:"Seaside Pet Clinic",d:"Dr. A. Mehta, general care",a:"Bandra West",lat:19.060,lng:72.830,er:false,h:"10 am to 8 pm",phone:""},
{n:"Northside Animal Hospital",d:"Dr. R. Iyer, surgery",a:"Andheri West",lat:19.136,lng:72.827,er:true,h:"Open 24 hours",phone:""},
{n:"Central Paws Hospital",d:"Dr. S. Khan, emergency care",a:"Dadar",lat:19.018,lng:72.844,er:true,h:"Open 24 hours",phone:""},
{n:"Lakeview Vet Centre",d:"Dr. P. Nair, skin and dental",a:"Powai",lat:19.118,lng:72.905,er:false,h:"9 am to 7 pm",phone:""},
{n:"Greenpark Pet Care",d:"Dr. M. Shah, birds and small pets",a:"Borivali",lat:19.231,lng:72.857,er:false,h:"11 am to 9 pm",phone:""},
{n:"Eastern Animal Emergency",d:"Dr. K. D'Souza, critical care",a:"Chembur",lat:19.052,lng:72.900,er:true,h:"Open 24 hours",phone:""}];
let me=null;
const $=id=>document.getElementById(id);
function km(c){const r=Math.PI/180,x=(c.lat-me.lat)*r,y=(c.lng-me.lng)*r;const h=Math.sin(x/2)**2+Math.cos(me.lat*r)*Math.cos(c.lat*r)*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))}
function render(){
 let l=clinics.filter(c=>!$("er").checked||c.er);
 if(me)l.sort((a,b)=>km(a)-km(b));
 $("listTitle").textContent=me?"Closest to you":"Vets and hospitals";
 $("list").innerHTML=l.map((c,i)=>`<article class="clinic"><h3><span>${c.n}</span>${me?`<span>${km(c).toFixed(1)} km</span>`:""}</h3>
 ${me&&i==0?"<p><b>Recommended: nearest to you</b></p>":""}<p>${c.d}</p><p class="mute">${c.a}. ${c.h}.</p>
 <div class="row">${c.phone?`<a class="btn sos" href="tel:${c.phone}">Call</a>`:""}<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}">Directions</a><button class="main" onclick="choose(${clinics.indexOf(c)})">Book</button></div></article>`).join("");
}
function locate(){
 const fail=()=>$("status").textContent="Your location isn’t available. Choose your area from the list instead.";
 if(!navigator.geolocation)return fail();
 $("status").textContent="Finding you…";
 navigator.geolocation.getCurrentPosition(p=>{me={lat:p.coords.latitude,lng:p.coords.longitude};$("status").textContent="Sorted by straight-line distance from you.";render()},fail,{timeout:8000});
}
function pickArea(){const c=clinics[$("area").value];me=c?{lat:c.lat,lng:c.lng}:null;$("status").textContent=c?"Sorted by straight-line distance from "+c.a+".":"";render()}
function emergency(){$("er").checked=true;render();if(!me)locate();$("status").textContent="Showing 24-hour care. Call ahead, keep your pet still and warm, and don’t give human medicines.";$("listTitle").scrollIntoView()}
function choose(i){$("clinic").value=i;$("book").scrollIntoView()}
function book(){
 if(!["owner","phone","pet","when"].every(i=>$(i).value.trim())){$("result").textContent="Add your name, phone number, pet and preferred time.";return}
 const c=clinics[$("clinic").value];
 $("result").textContent=`Request saved on this page for ${$("pet").value} at ${c.n}. This demo does not send it to the clinic.`;
}
$("area").innerHTML='<option value="">Select an area</option>'+clinics.map((c,i)=>`<option value="${i}">${c.a}</option>`).join("");
$("clinic").innerHTML=clinics.map((c,i)=>`<option value="${i}">${c.n}: ${c.d}</option>`).join("");
render();
