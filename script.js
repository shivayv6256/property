const rateSelect = document.getElementById("rateSelect");
const gajInput = document.getElementById("gajInput");
const totalPrice = document.getElementById("totalPrice");
const inquiryForm = document.getElementById("inquiryForm");
const formSuccess = document.getElementById("formSuccess");

function calculatePrice() {
  const rate = parseFloat(rateSelect.value) || 0;
  const sqYards = parseFloat(gajInput.value) || 0;
  const total = rate * sqYards;
  totalPrice.innerText = "₹" + total.toLocaleString("en-IN");
}

if (rateSelect && gajInput) {
  rateSelect.addEventListener("change", calculatePrice);
  gajInput.addEventListener("input", calculatePrice);
}

function selectZone(zoneValue) {
  const reqSelect = document.getElementById("reqType");
  if (reqSelect) {
    reqSelect.value = zoneValue;
  }
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("custName").value;
    const zone = document.getElementById("reqType").value;
    const size = document.getElementById("budget").value;

    formSuccess.style.display = "block";
    formSuccess.innerText =
      "Thank you, " +
      name +
      "! Your inquiry for " +
      zone +
      " (" +
      size +
      ") has been recorded. Narendra Kumar Yadav (+91 95807 91517) will contact you shortly.";
    inquiryForm.reset();
  });
}
