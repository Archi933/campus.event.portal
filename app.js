const defaultEvents = [
    {
        title: "Hackathon 2026",
        category: "Competition",
        date: "05",
        month: "NOV",
        venue: "Main Auditorium",
        time: "9:00 AM",
        filled: 2,
        seats: 3,
        color: "competition"
    },
    {
        title: "Cloud Workshop",
        category: "Workshop",
        date: "10",
        month: "NOV",
        venue: "Lab 5, Block 34",
        time: "2:00 PM",
        filled: 12,
        seats: 40,
        color: "workshop"
    },
    {
        title: "AI in Healthcare",
        category: "Seminar",
        date: "14",
        month: "NOV",
        venue: "Seminar Hall 2",
        time: "11:00 AM",
        filled: 27,
        seats: 60,
        color: "seminar"
    },
    {
        title: "Cultural Fest",
        category: "Fest",
        date: "20",
        month: "NOV",
        venue: "Open Air Theatre",
        time: "5:00 PM",
        filled: 200,
        seats: 200,
        color: "fest"
    }
];

const getEvents = () => {
    try {
        return JSON.parse(localStorage.getItem("campusEvents")) || defaultEvents;
    } catch {
        return defaultEvents;
    }
};

const saveEvents = events =>
    localStorage.setItem("campusEvents", JSON.stringify(events));

function eventCard(event) {
    const seatsLeft = Math.max(0, event.seats - event.filled);
    const percentFilled = Math.min(100, event.filled / event.seats * 100);

    return `
    <article class="event-card" data-category="${event.category}">
      <a href="event.html" class="event-cover ${event.color || "competition"}">
        <span>${event.category}</span>
        <time>${event.date}<small>${event.month}</small></time>
      </a>
      <div class="event-info">
        <h3>${event.title}</h3>
        <p>${event.venue} · ${event.time || "9:00 AM"}</p>
        <div class="progress">
          <i style="width:${percentFilled}%;${seatsLeft === 0 ? "background:#fb414b" : ""}"></i>
        </div>
        <div class="event-meta">
          <span class="${seatsLeft === 0 ? "closed" : ""}">
            ${seatsLeft === 0 ? "Event full" : `${seatsLeft} of ${event.seats} seats left`}
          </span>
          ${seatsLeft
            ? '<a class="button gradient" href="register.html">Register</a>'
            : '<button class="button" disabled>Closed</button>'
        }
        </div>
      </div>
    </article>`;
}

function renderHome() {
    const grid = document.getElementById("eventGrid");
    if (!grid) return;

    grid.innerHTML = getEvents().map(eventCard).join("");

    document.querySelectorAll(".filter").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
            button.classList.add("active");

            document.querySelectorAll(".event-card").forEach(card => {
                card.hidden =
                    button.dataset.filter !== "All" &&
                    card.dataset.category !== button.dataset.filter;
            });
        });
    });
}

function renderManage() {
    const tableBody = document.getElementById("manageEvents");
    if (!tableBody) return;

    const events = getEvents();

    tableBody.innerHTML = events.map((event, index) => {
        const isFull = event.filled >= event.seats;
        const status = isFull
            ? "Full"
            : event.filled / event.seats > 0.65
                ? "Almost full"
                : "Open";

        return `
      <tr>
        <td><strong>${event.title}</strong></td>
        <td>${event.date} ${event.month}</td>
        <td>${event.filled} / ${event.seats}</td>
        <td><span class="status ${isFull ? "full-status" : ""}">${status}</span></td>
        <td>
          <button type="button" onclick="showParticipants('${event.title}')">Participants</button>
          <button type="button" class="delete-btn" data-delete="${index}">Delete</button>
        </td>
      </tr>`;
    }).join("");

    document.getElementById("eventCount").textContent = events.length;

    tableBody.querySelectorAll("[data-delete]").forEach(button => {
        button.addEventListener("click", () => {
            const updatedEvents = getEvents();
            updatedEvents.splice(Number(button.dataset.delete), 1);
            saveEvents(updatedEvents);
            renderManage();
        });
    });
}

window.showParticipants = name => {
    alert(`Participants for ${name}\nParticipant list will appear here.`);
};

document.addEventListener("DOMContentLoaded", () => {
      let currentTheme = localStorage.getItem("campusTheme") || "light";
  document.documentElement.dataset.theme = currentTheme;

  const nav = document.querySelector(".topbar nav");

  if (nav && !document.getElementById("themeToggle")) {
    const themeButton = document.createElement("button");
    themeButton.id = "themeToggle";
    themeButton.className = "theme-toggle";
    themeButton.type = "button";

    const updateThemeButton = () => {
      themeButton.textContent =
        currentTheme === "dark" ? "Light mode" : "Dark mode"; 
      
    };

    updateThemeButton();
    nav.insertBefore(themeButton, nav.querySelector(".nav-cta"));

    themeButton.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = currentTheme;
      localStorage.setItem("campusTheme", currentTheme);
      updateThemeButton();
    });
  }
    renderHome();
    renderManage();

    const eventForm = document.getElementById("eventForm");
    if (eventForm) {
        eventForm.addEventListener("submit", event => {
            event.preventDefault();

            const date = new Date(document.getElementById("eventDate").value);
            const category = document.getElementById("eventCategory").value;
            const categoryColors = {
                Competition: "competition",
                Workshop: "workshop",
                Seminar: "seminar",
                Fest: "fest"
            };

            const events = getEvents();
            events.push({
                title: document.getElementById("eventTitle").value,
                category,
                date: String(date.getDate()).padStart(2, "0"),
                month: date.toLocaleString("en", { month: "short" }).toUpperCase(),
                venue: document.getElementById("eventVenue").value,
                time: "9:00 AM",
                filled: 0,
                seats: Number(document.getElementById("eventSeats").value),
                color: categoryColors[category]
            });

            saveEvents(events);
            eventForm.reset();
            renderManage();
        });
    }

    const nameInput = document.getElementById("regName");
    const numberInput = document.getElementById("regNumber");

    if (nameInput) {
        nameInput.addEventListener("input", () => {
            document.getElementById("ticketName").textContent = nameInput.value || "Your name";
        });
    }

    if (numberInput) {
        numberInput.addEventListener("input", () => {
            document.getElementById("ticketNumber").textContent = numberInput.value || "—";
        });
    }

    const registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", event => {
            event.preventDefault();

            const eventTitle = document.getElementById("regEvent").value.split(" · ")[0];
            const events = getEvents();
            const selectedEvent = events.find(item => item.title === eventTitle);

            if (selectedEvent && selectedEvent.filled >= selectedEvent.seats) {
                alert("Sorry, this event is full.");
                return;
            }

            const bookingId =
                "CE-" +
                Date.now().toString(36).toUpperCase() +
                Math.random().toString(36).slice(2, 6).toUpperCase();

            const registration = {
                bookingId,
                event: eventTitle,
                name: document.getElementById("regName").value.trim(),
                registrationNumber: document.getElementById("regNumber").value.trim(),
                email: document.getElementById("regEmail").value.trim(),
                checkedIn: false
            };

            const registrations = JSON.parse(
                localStorage.getItem("campusRegistrations") || "[]"
            );

            registrations.push(registration);
            localStorage.setItem("campusRegistrations", JSON.stringify(registrations));

            if (selectedEvent) {
                selectedEvent.filled++;
                saveEvents(events);
            }

            document.getElementById("ticketEvent").textContent = eventTitle;
            document.getElementById("ticketName").textContent = registration.name;
            document.getElementById("ticketNumber").textContent =
                registration.registrationNumber;
            document.getElementById("ticketBookingId").textContent = bookingId;

            const qrBox = document.getElementById("ticketQR");
            qrBox.innerHTML = "";

            if (typeof QRCode !== "undefined") {
                new QRCode(qrBox, {
                    text: bookingId,
                    width: 100,
                    height: 100
                });
            } else {
                qrBox.textContent = "QR library did not load. Check your internet connection.";
            }

            alert("Registration confirmed. Your QR ticket is ready.");
        });
    }

    document.querySelectorAll(".role-switch button").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".role-switch button").forEach(item => {
                item.classList.remove("selected");
            });
            button.classList.add("selected");
        });
    });

    ["loginForm", "signupForm"].forEach(id => {
        const form = document.getElementById(id);
        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();
            alert(id === "loginForm" ? "Login details submitted." : "Your account has been created.");
        });
    });
    const startScannerButton = document.getElementById("startQrScanner");

    if (startScannerButton) {
        startScannerButton.addEventListener("click", async () => {
            const result = document.getElementById("scanResult");

            if (typeof Html5Qrcode === "undefined") {
                result.textContent = "Scanner library did not load. Check your internet connection.";
                return;
            }

            result.textContent = "Starting camera…";
            startScannerButton.disabled = true;

            const scanner = new Html5Qrcode("qr-reader");
            let handled = false;

            try {
                await scanner.start(
                    { facingMode: "environment" },
                    { fps: 10, qrbox: { width: 220, height: 220 } },
                    async decodedText => {
                        if (handled) return;
                        handled = true;

                        const registrations = JSON.parse(
                            localStorage.getItem("campusRegistrations") || "[]"
                        );
                        const registration = registrations.find(
                            item => item.bookingId === decodedText.trim()
                        );

                        if (!registration) {
                            result.textContent = "Invalid ticket: booking ID was not found.";
                        } else if (registration.checkedIn) {
                            result.textContent =
                                `Already checked in: ${registration.name} — ${registration.event}`;
                        } else {
                            registration.checkedIn = true;
                            localStorage.setItem(
                                "campusRegistrations",
                                JSON.stringify(registrations)
                            );
                            result.textContent =
                                `Checked in: ${registration.name} — ${registration.event}`;
                        }

                        await scanner.stop().catch(() => { });
                        startScannerButton.disabled = false;
                    }
                );

                result.textContent = "Camera is on. Point it at a ticket QR code.";
            } catch (error) {
                result.textContent =
                    "Could not start the camera. Allow camera access and try again.";
                startScannerButton.disabled = false;
            }
        });
    }
});
