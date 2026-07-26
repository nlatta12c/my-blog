// Intake form — submits to Web3Forms via fetch so the page never reloads.
(function () {
  var form = document.getElementById("intake-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var submitBtn = form.querySelector(".submit");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (form.querySelector(".hp").checked) return; // honeypot tripped, silently drop

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    status.textContent = "";
    status.className = "form-status";

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          status.textContent = "Thanks — we'll be in touch.";
          status.classList.add("ok");
        } else {
          status.textContent = "Something went wrong. Please try again.";
          status.classList.add("err");
        }
      })
      .catch(function () {
        status.textContent = "Something went wrong. Please try again.";
        status.classList.add("err");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      });
  });
})();
