// Show current time
function updateTime() {
    const now = new Date();
    document.getElementById("time").textContent = now.toLocaleString();
}
document.addEventListener("DOMContentLoaded", function() {
    updateTime();
    setInterval(updateTime, 1000);
});

// Handle form submit
document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const genderEl = document.querySelector('input[name="gender"]:checked');
    const message = document.getElementById("message").value.trim();

    // --- Validation ---
    if (!name) {
      alert("Nama wajib diisi!");
      return;
    }
    if (!dob) {
      alert("Tanggal lahir wajib diisi!");
      return;
    }
    if (!genderEl) {
      alert("Pilih jenis kelamin!");
      return;
    }
    if (!message) {
      alert("Pesan tidak boleh kosong!");
      return;
    }

    const gender = genderEl.value;

    // --- Update Welcome Message ---
    document.getElementById("welcome").textContent = `Hi ${name}, Welcome To Website`;

    // --- Show Submitted Values ---
    document.getElementById("output").innerHTML = `
      <p><strong>Current time:</strong> ${new Date().toString()}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
});