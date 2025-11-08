const API_URL = "https://stjoseph-backend.onrender.com/api";

// Load events dynamically
fetch(`${API_URL}/events`)
  .then(res => res.json())
  .then(events => {
    const list = document.getElementById('events-list');
    if(list){
      list.innerHTML = events.map(e => `
        <li><strong>${e.title}</strong> (${e.event_date})<br>${e.description}</li>
      `).join('');
    }
  });

// Handle donations
const form = document.getElementById('donation-form');
if(form){
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = {
      name: form.querySelector('[name="name"]').value,
      email: form.querySelector('[name="email"]').value,
      amount: form.querySelector('[name="amount"]').value,
      purpose: form.querySelector('[name="purpose"]').value
    };
    fetch(`${API_URL}/donate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
      alert(result.message);
      form.reset();
    });
  });
}
