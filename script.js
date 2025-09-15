const services = [
  { name: "জাতীয় জরুরি সেবা", english: "National Emergency", number: "999", category: "General", icon: '<img class="heart-icon" src="/assets/emergency.png" />' },
  { name: "পুলিশ ", english: "Police Helpline", number: "999", category: "Police", icon: '<img class="heart-icon" src="/assets/police.png" />' },
  { name: "ফায়ার সার্ভিস", english: "Fire Service", number: "999", category: "Fire", icon: '<img class="heart-icon" src="/assets/fire-service.png" />' },
  { name: "অ্যাম্বুলেন্স", english: "Ambulance Service", number: "1994-999999", category: "Health", icon: "🚑" },
  { name: "নারী ও শিশু সহায়তা", english: "Women & Child Helpline", number: "109", category: "Support", icon: "👩‍👧" },
  { name: "দুদক", english: "Anti-Corruption", number: "106", category: "Legal", icon: "⚖️" },
  { name: "বিদ্যুৎ বিভ্রাট", english: "National Emergency", number: "999", category: "General", icon: '<img class="heart-icon" src="/assets/emergency.png" />', },
  { name: "ব্র্যাক", english: "National Emergency", number: "999", category: "General", icon: '<img class="heart-icon" src="/assets/emergency.png" />' },
  { name: "বাংলাদেশ রেলওয়ে", english: "National Emergency", number: "999", category: "General", icon: '<img class="heart-icon" src="/assets/emergency.png" />' },

  
];

let heartCount = 0;
let coinCount = 100;
let copyCount = 0;

const heartDisplay = document.getElementById("heartCount");
const coinDisplay = document.getElementById("coinCount");
const copyDisplay = document.getElementById("copyCount");
const cardContainer = document.getElementById("cardContainer");
const historyList = document.getElementById("historyList");

services.forEach(service => {
  const card = document.createElement("div");
  card.className = "card bg-white text-black shadow-md p-4 rounded";

  card.innerHTML = `
    <div class="flex justify-between items-center">
      <span class="text-2xl">${service.icon}</span>
      <button onclick="addHeart()" class="text-pink-500 text-xl"><img class="heart-icon" src="/assets/heart.png" /></button>
    </div>
    <h4 class="font-bold mt-2">${service.name}</h4>
    <p>${service.english}</p>
    <p class="font-mono text-sm">📞 ${service.number}</p>
    <span class="badge badge-info mt-2">${service.category}</span>
    <div class="mt-4 flex justify-between">
      <button onclick="copyNumber('${service.number}')" class="btn btn-sm btn-outline">📋 Copy</button>
      <button onclick="makeCall('${service.english}', '${service.number}')" class="btn btn-sm btn-primary">📞 Call</button>
    </div>
  `;
  cardContainer.appendChild(card);
});

function addHeart() {
  heartCount++;
  heartDisplay.textContent = heartCount;
}

function copyNumber(number) {
  navigator.clipboard.writeText(number);
  copyCount++;
  copyDisplay.textContent = copyCount;
}

function makeCall(name, number) {
  if (coinCount < 20) {
    alert("❌ Not enough coins to make a call.");
    return;
  }

  alert(`📞 Calling ${name} at ${number}`);
  coinCount -= 20;
  coinDisplay.textContent = coinCount;

  // Create timestamp
  const now = new Date();
  const timestamp = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Create list item
  const li = document.createElement("li");
  li.classList.add("call-history-list", "flex", "justify-between", "items-center", "p-2", "border-b");

  // Left side (name + number)
  const leftDiv = document.createElement("div");
  leftDiv.innerHTML = `<strong>${name}</strong><br><span>${number}</span>`;

  // Right side (time)
  const rightDiv = document.createElement("div");
  rightDiv.textContent = timestamp;
  rightDiv.classList.add("text-sm", "text-gray-500");

  // Append elements
  li.appendChild(leftDiv);
  li.appendChild(rightDiv);
  historyList.appendChild(li);
}


function clearHistory() {
  historyList.innerHTML = "";
}