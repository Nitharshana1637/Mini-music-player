const songs = [
{id:1,title:"Dreamscape",artist:"Nova",album:"Skyline",genre:"Chill",duration:"3:42"},
{id:2,title:"Ocean Breeze",artist:"Luna",album:"Calm",genre:"Chill",duration:"4:21"},
{id:3,title:"Sunset Drive",artist:"Aero",album:"Road",genre:"Pop",duration:"2:58"},
{id:4,title:"Nightfall",artist:"Nova",album:"Skyline",genre:"Chill",duration:"3:12"},
{id:5,title:"Rainy Days",artist:"Luna",album:"Calm",genre:"Chill",duration:"5:02"},
{id:6,title:"Dynamite",artist:"BTS",album:"BE",genre:"Kpop",duration:"3:19"},
{id:7,title:"Butter",artist:"BTS",album:"Butter",genre:"Kpop",duration:"2:44"},
{id:8,title:"Boy With Luv",artist:"BTS",album:"Persona",genre:"Kpop",duration:"3:49"},
{id:9,title:"Fake Love",artist:"BTS",album:"Tear",genre:"Kpop",duration:"4:02"},
{id:10,title:"ON",artist:"BTS",album:"Map",genre:"Kpop",duration:"5:53"},

{id:11,title:"Seven",artist:"Jungkook",album:"Golden",genre:"Pop",duration:"3:04"},
{id:12,title:"Standing Next to You",artist:"Jungkook",album:"Golden",genre:"Pop",duration:"3:26"},
{id:13,title:"Like Crazy",artist:"Jimin",album:"Face",genre:"Pop",duration:"3:32"},
{id:14,title:"Set Me Free Pt.2",artist:"Jimin",album:"Face",genre:"Pop",duration:"3:20"},

{id:15,title:"MORE",artist:"J-Hope",album:"Jack In The Box",genre:"HipHop",duration:"3:00"},
{id:16,title:"Arson",artist:"J-Hope",album:"Jack In The Box",genre:"HipHop",duration:"2:39"},

{id:17,title:"Wild Flower",artist:"RM",album:"Indigo",genre:"HipHop",duration:"4:33"},
{id:18,title:"Still Life",artist:"RM",album:"Indigo",genre:"HipHop",duration:"3:20"},

{id:19,title:"Love Me Again",artist:"V",album:"Layover",genre:"R&B",duration:"3:03"},
{id:20,title:"Slow Dancing",artist:"V",album:"Layover",genre:"R&B",duration:"3:10"},

{id:21,title:"The Astronaut",artist:"Jin",album:"Single",genre:"Pop",duration:"4:42"},

{id:22,title:"Cupid",artist:"FIFTY FIFTY",album:"Single",genre:"Pop",duration:"2:54"},
{id:23,title:"Love Me Like You Do",artist:"Ellie Goulding",album:"Delirium",genre:"Pop",duration:"4:12"}
];

/* DOM FIX (TypeScript safe) */
const grid = document.getElementById("playlistGrid");
const nowBox = document.getElementById("nowBox");
const recentBox = document.getElementById("recentBox");

const genreFilter = document.getElementById("genreFilter");
const artistFilter = document.getElementById("artistFilter");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

let active = null;
let recent = [];

/* FILTER */
function applyFilters(){
  let list = [...songs];

  if(genreFilter.value !== "all")
    list = list.filter(s => s.genre === genreFilter.value);

  if(artistFilter.value !== "all")
    list = list.filter(s => s.artist === artistFilter.value);

  if(searchInput.value)
    list = list.filter(s =>
      s.title.toLowerCase().includes(searchInput.value.toLowerCase())
    );

  const key = sortSelect.value;
  list.sort((a,b)=> String(a[key]).localeCompare(String(b[key])));

  render(list);
}

/* RENDER */
function render(list){
  grid.innerHTML = "";

  list.forEach(song=>{
    const div = document.createElement("div");
    div.className = "song-card";

    /* ✅ FIXED TEMPLATE STRING */
    div.innerHTML = `
      <div class="cover"></div>
      <div>
        <h4>${song.title}</h4>
        <p>${song.artist} • ${song.album}</p>
      </div>
    `;

    div.onclick = ()=>{
      if(active) active.classList.remove("active");
      div.classList.add("active");
      active = div;

      nowBox.classList.remove("glow");
      void nowBox.offsetWidth;
      nowBox.classList.add("glow");

      /* ✅ FIXED TEMPLATE STRING */
      nowBox.innerHTML = `
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
        <p>${song.album}</p>
      `;

      recent.unshift(song);
      if(recent.length>5) recent.pop();

      recentBox.innerHTML="";
      recent.forEach(s=>{
        const d=document.createElement("div");
        d.className="recentItem";
        d.textContent=`${s.title} - ${s.artist}`;
        recentBox.appendChild(d);
      });
    };

    grid.appendChild(div);
  });
}

/* FILTER DROPDOWN */
function populateFilters(){
  const genres = ["all", ...new Set(songs.map(s => s.genre))];
  const artists = ["all", ...new Set(songs.map(s => s.artist))];

  genres.forEach(g=>{
    const opt=document.createElement("option");
    opt.value=g;
    opt.textContent=g;
    genreFilter.appendChild(opt);
  });

  artists.forEach(a=>{
    const opt=document.createElement("option");
    opt.value=a;
    opt.textContent=a;
    artistFilter.appendChild(opt);
  });
}

/* EVENTS */
genreFilter.onchange = applyFilters;
artistFilter.onchange = applyFilters;
searchInput.oninput = applyFilters;
sortSelect.onchange = applyFilters;

/* INIT */
populateFilters();
render(songs);