document.addEventListener("DOMContentLoaded", () => {
  const timeNow = document.getElementById("time-now");
  const sliders = document.querySelectorAll(".temp-slider");
  const toggles = document.querySelectorAll(".light-toggle");
  const eveningBtn = document.getElementById("evening-scene");

  // Laikas viršuje
  function updateTime() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    timeNow.textContent = `${h}:${m}`;
  }
  updateTime();
  setInterval(updateTime, 30000);

  // Temperatūros reikšmės 
  sliders.forEach(slider => {
    const valueSpan = slider.parentElement.querySelector(".temp-value");

    function showValue() {
      valueSpan.textContent = `${slider.value} °C`;
    }

    slider.addEventListener("input", showValue);
    showValue();
  });

  // Įjungta / Išjungta
  toggles.forEach(toggle => {
    function updateLabel() {
      const label = toggle.parentElement;
      label.lastChild.textContent = toggle.checked ? " Įjungta" : " Išjungta";
    }

    toggle.addEventListener("change", updateLabel);
    updateLabel();
  });

  // Vakaro scenarijus
  eveningBtn.addEventListener("click", () => {
    const roomCards = document.querySelectorAll(".room-card");

    roomCards.forEach(card => {
      const name = card.querySelector("h3").textContent.trim().toLowerCase();
      const light = card.querySelector(".light-toggle");
      const slider = card.querySelector(".temp-slider");

      if (name === "svetainė") {
        light.checked = true;
        slider.value = 20;
      } else if (name === "virtuvė") {
        light.checked = true;
        slider.value = 20;
      } else if (name === "miegamasis") {
        light.checked = false;
        slider.value = 18;
      }

      light.dispatchEvent(new Event("change"));
      slider.dispatchEvent(new Event("input"));
    });
  });
});
