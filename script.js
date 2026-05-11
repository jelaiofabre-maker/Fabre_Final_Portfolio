document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const sendBtn = document.getElementById("sendBtn");
  const statusMsg = document.getElementById("statusMsg");

  const inputs = [nameInput, emailInput, subjectInput, messageInput];

  // 🔥 LIVE CHECK
  inputs.forEach(input => {
    input.addEventListener("input", checkForm);
  });

  function checkForm() {
    const allFilled = inputs.every(input => input.value.trim() !== "");

    if (allFilled) {
      sendBtn.classList.add("success");
    } else {
      sendBtn.classList.remove("success");
    }
  }

  // 🔥 CLICK VALIDATION
  sendBtn.addEventListener("click", function () {
    let isValid = true;

    inputs.forEach(input => {
      input.classList.remove("error");

      if (input.value.trim() === "") {
        input.classList.add("error");
        isValid = false;
      }
    });

    if (!isValid) {
      statusMsg.textContent = "Failed: Please fill out all form.";
      statusMsg.style.color = "red";
      return;
    }

    // ✅ SUCCESS
    statusMsg.textContent = "Message sent successfully!";
    statusMsg.style.color = "#22c55e";
  });
});

function switchTab(tabName) {
  const tabs = ["projects", "experience", "education"];
  tabs.forEach((t) => {
    const el = document.getElementById(`tab-${t}`);
    if (el) el.classList.remove("active");
  });
  document.getElementById(`tab-${tabName}`).classList.add("active");
  const allBtns = document.querySelectorAll(".tab");
  allBtns.forEach((btn) => btn.classList.remove("active"));
  const activeBtn = Array.from(allBtns).find((btn) =>
    btn.innerText.trim().toLowerCase().includes(tabName.toLowerCase()),
  );
  if (activeBtn) activeBtn.classList.add("active");
}
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
      else entry.target.classList.remove("visible");
    });
  },
  { threshold: 0.15 },
);
document
  .querySelectorAll(
    ".fade-in, .slide-left, .slide-right, .slide-down, .zoom-in",
  )
  .forEach((el) => observer.observe(el));
document
  .querySelectorAll(
    ".fade-in, .slide-left, .slide-right, .slide-down, .zoom-in",
  )
  .forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("visible");

  });
