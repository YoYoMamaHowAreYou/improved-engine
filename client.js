// Simple static storage
let messages = [];
let bottles = [];
let polls = [];
let username = "";

// Name modal
const nameModal = document.getElementById("nameModal");
const usernameInput = document.getElementById("usernameInput");
document.getElementById("nameSubmit").addEventListener("click", () => {
  if (!usernameInput.value) return;
  username = usernameInput.value;
  nameModal.style.display = "none";
  document.getElementById("app").style.display = "block";
});

// Chat
document.getElementById("sendMsg").addEventListener("click", () => {
  const msgInput = document.getElementById("chatInput");
  if (!msgInput.value) return;
  messages.push(`${username}: ${msgInput.value}`);
  renderMessages();
  msgInput.value = "";
});

function renderMessages() {
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = messages.map(m => `<div>${m}</div>`).join("");
}

// Bottles
document.getElementById("sendBottle").addEventListener("click", () => {
  const bottleInput = document.getElementById("bottleInput");
  if (!bottleInput.value) return;
  bottles.push(`${username}: ${bottleInput.value}`);
  renderBottles();
  bottleInput.value = "";
});

function renderBottles() {
  const bottlesDiv = document.getElementById("bottles");
  bottlesDiv.innerHTML = bottles.map(b => `<div>🍼 ${b}</div>`).join("");
}

// Polls
document.getElementById("createPoll").addEventListener("click", () => {
  const q = document.getElementById("pollQuestion").value;
  const opts = document.getElementById("pollOptions").value.split(",").map(o=>o.trim());
  if (!q || opts.length === 0) return;
  polls.push({ question: q, options: opts, votes: Array(opts.length).fill(0) });
  renderPolls();
  document.getElementById("pollQuestion").value = "";
  document.getElementById("pollOptions").value = "";
});

function renderPolls() {
  const pollsDiv = document.getElementById("polls");
  pollsDiv.innerHTML = polls.map((p, i) => `
    <div>
      <b>${p.question}</b>
      <div>${p.options.map((o,j) => `<button onclick="vote(${i},${j})">${o} (${p.votes[j]})</button>`).join("")}</div>
    </div>
  `).join("");
}

function vote(pollIndex, optionIndex) {
  polls[pollIndex].votes[optionIndex]++;
  renderPolls();
}

// Admin button
document.getElementById("adminBtn").addEventListener("click", () => {
  document.getElementById("adminModal").style.display = "block";
});
