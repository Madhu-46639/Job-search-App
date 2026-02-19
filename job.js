const jobs = [
  {
    title:"Frontend Developer",
    company:"Infosys",
    location:"Bangalore",
    type:"Full Time",
    category:"Frontend",
    salary:"$80k - $100k",
    
  },
  {
    title:"Backend Developer",
    company:"CodeWorks",
    location:"Hyderabad",
    type:"Full Time",
    category:"Backend",
    salary:"$90k - $120k",
    
  },
  {
    title:"UI/UX Designer",
    company:"DesignHub",
    location:"Chennai",
    type:"Contract",
    category:"Design",
    salary:"$70k - $95k",
    
  },
  {
    title:"Data Analyst",
    company:"Insight AI",
    location:"America",
    type:"Full Time",
    category:"Data",
    salary:"$85k - $110k",
    
  }
];

let savedJobs =
  JSON.parse(localStorage.getItem("savedJobs")) || [];

function displayJobs(filtered = jobs){
  const container = document.getElementById("job-container");
  container.innerHTML = "";
  filtered.forEach((job,index)=>{
    const saved = savedJobs.includes(index) ? "❤️" : "🤍";
    const card = document.createElement("div");
    card.className = "job-card";
    card.innerHTML = `
      <span class="save" onclick="toggleSave(${index})">${saved}</span>
      <h2>${job.title}</h2>
      <p class="company">${job.company}</p>
      <p>📍 ${job.location}</p>
      <p>🕒 ${job.type}</p>
      <p class="salary">💰 ${job.salary}</p>

      <button onclick="applyJob('${job.title}')">Apply</button>
    `;

    container.appendChild(card);
  });
}

function toggleSave(index){

  if(savedJobs.includes(index)){
    savedJobs = savedJobs.filter(i=>i!==index);
  }else{
    savedJobs.push(index);
  }

  localStorage.setItem(
    "savedJobs",
    JSON.stringify(savedJobs)
  );

  filterJobs();
}

function filterJobs(){

  const search =
    document.getElementById("search").value.toLowerCase();

  const category =
    document.getElementById("category").value;

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search) &&
    (category === "" || job.category === category)
  );

  displayJobs(filtered);
}

function applyJob(title){
  document.getElementById("popup").style.display="flex";
  document.getElementById("popup-text").innerText =
    `You applied for ${title}`;
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}
displayJobs();
