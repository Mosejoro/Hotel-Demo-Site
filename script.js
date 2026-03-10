// NAV scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// Hamburger
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Gallery tabs
document.querySelectorAll(".gallery-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".gallery-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// Set default dates
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const dayAfter = new Date(today);
dayAfter.setDate(today.getDate() + 3);
const fmt = (d) => d.toISOString().split("T")[0];

["checkin", "b-checkin"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.value = fmt(tomorrow);
});
["checkout", "b-checkout"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.value = fmt(dayAfter);
});

// Hero widget price calculator
function calcHeroPrice() {
  const ci = document.getElementById("checkin").value;
  const co = document.getElementById("checkout").value;
  const rate = parseInt(document.getElementById("roomtype").value);
  if (!ci || !co) return;
  const nights = Math.max(
    0,
    Math.round((new Date(co) - new Date(ci)) / 86400000)
  );
  const total = nights * rate;
  document.getElementById("totalPrice").textContent =
    nights > 0 ? "₦" + total.toLocaleString() : "₦0";
  document.getElementById("nightsLabel").textContent =
    nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : "Invalid dates";
}
["checkin", "checkout", "roomtype"].forEach((id) => {
  document.getElementById(id)?.addEventListener("change", calcHeroPrice);
});
calcHeroPrice();

// Booking summary
function updateSummary() {
  const ci = document.getElementById("b-checkin").value;
  const co = document.getElementById("b-checkout").value;
  const rate = parseInt(document.getElementById("b-room").value);
  const roomName = document
    .getElementById("b-room")
    .options[document.getElementById("b-room").selectedIndex].text.split(
      " — "
    )[0];
  if (!ci || !co) return;
  const nights = Math.max(
    0,
    Math.round((new Date(co) - new Date(ci)) / 86400000)
  );
  if (nights <= 0) return;
  const subtotal = nights * rate;
  const vat = Math.round(subtotal * 0.075);
  const service = Math.round(subtotal * 0.05);
  const total = subtotal + vat + service;

  document.getElementById("sumRoom").textContent = roomName;
  document.getElementById("sumNights").textContent = `${nights} night${
    nights > 1 ? "s" : ""
  }`;
  document.getElementById("sumRate").textContent =
    "₦" + subtotal.toLocaleString();
  document.getElementById("sumTax").textContent = "₦" + vat.toLocaleString();
  document.getElementById("sumService").textContent =
    "₦" + service.toLocaleString();
  document.getElementById("sumTotal").textContent =
    "₦" + total.toLocaleString();
  document.getElementById("bookingSummary").classList.add("visible");
}
["b-checkin", "b-checkout", "b-room"].forEach((id) => {
  document.getElementById(id)?.addEventListener("change", updateSummary);
});
updateSummary();

// Scroll to booking
function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  // sync dates
  document.getElementById("b-checkin").value =
    document.getElementById("checkin").value;
  document.getElementById("b-checkout").value =
    document.getElementById("checkout").value;
  setTimeout(updateSummary, 200);
}

// Submit booking
function submitBooking() {
  const name = document.querySelector('#booking input[type="text"]').value;
  if (!name) {
    alert("Please enter your full name.");
    return;
  }
  alert(
    `🎉 Thank you, ${name}!\n\nYour reservation request has been received.\nOur team will contact you within 10 minutes to confirm.\n\n— Delux Hotel`
  );
}

// WhatsApp booking
function waBook() {
  const room = document
    .getElementById("b-room")
    .options[document.getElementById("b-room").selectedIndex].text.split(
      " — "
    )[0];
  const ci = document.getElementById("b-checkin").value;
  const co = document.getElementById("b-checkout").value;
  const guests = document.getElementById("b-guests").value;
  const msg = encodeURIComponent(
    `Hello, I would like to book a ${room} from ${ci} to ${co} for ${guests}. Please confirm availability and pricing. Thank you.`
  );
  window.open(`https://wa.me/2348001234567?text=${msg}`, "_blank");
}

// Modal
const roomData = {
  standard: {
    tag: "Standard Room",
    name: "Standard Room",
    meta: ["25m²", "Queen Bed", "1–2 Guests", "City View"],
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Flat-Screen TV",
      "Mini Bar",
      "In-Room Safe",
      "Rain Shower",
      "Desk Workspace",
    ],
    price: "₦45,000",
  },
  deluxe: {
    tag: "Deluxe Room · Most Value",
    name: "Deluxe Room",
    meta: ["35m²", "King Bed", "1–3 Guests", "Garden View"],
    amenities: [
      "Free Wi-Fi",
      "Breakfast Included",
      "Bathtub",
      "Lounge Area",
      "Room Service",
      "Private Balcony",
      "Nespresso Machine",
      "Premium Toiletries",
    ],
    price: "₦75,000",
  },
  suite: {
    tag: "Executive Suite · Premium",
    name: "Executive Suite",
    meta: ["50m²", "Super King", "1–4 Guests", "Sea View"],
    amenities: [
      "Butler Service",
      "Full Breakfast",
      "Jacuzzi",
      "Full Living Room",
      "Dining Area",
      "Premium Bar",
      "Airport Transfer",
      "Priority Spa Access",
      "Evening Turndown",
    ],
    price: "₦120,000",
  },
};

function openModal(type) {
  const d = roomData[type];
  document.getElementById("modal-tag").textContent = d.tag;
  document.getElementById("modal-name").textContent = d.name;
  document.getElementById("modal-meta").innerHTML = d.meta
    .map((m) => `<span>${m}</span>`)
    .join("");
  document.getElementById("modal-amenities").innerHTML = d.amenities
    .map((a) => `<span class="room-amenity">${a}</span>`)
    .join("");
  document.getElementById(
    "modal-price"
  ).innerHTML = `${d.price} <span>/ night</span>`;
  document.getElementById("modal-book-btn").onclick = () => {
    document.getElementById("modalOverlay").classList.remove("open");
    document.getElementById("b-room").value =
      type === "standard" ? "45000" : type === "deluxe" ? "75000" : "120000";
    scrollToBooking();
  };
  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal(e) {
  if (e.target === document.getElementById("modalOverlay")) {
    document.getElementById("modalOverlay").classList.remove("open");
  }
}
