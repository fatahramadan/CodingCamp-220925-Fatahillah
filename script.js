document.addEventListener("DOMContentLoaded", () => {
  const name = prompt("Please enter your name:");
  if (name) {
    document.getElementById("welcome-text").innerText =
      `Hi ${name}, Welcome to Website`;
  }
});

document.getElementById("message-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    alert("All fields are required!");
    return;
  }

  document.getElementById("output").innerHTML = `
    <h4>Submitted Data:</h4>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Phone:</b> ${phone}</p>
    <p><b>Message:</b> ${message}</p>
  `;
});
