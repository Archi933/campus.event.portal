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
    const detailsUrl = `event.html?title=${encodeURIComponent(event.title)}`;

    return `
    <article class="event-card" data-category="${event.category}">
      <a href="${detailsUrl}" class="event-cover ${event.color || "competition"}">
        <span>${event.category}</span>
        <time>${event.date}<small>${event.month}</small></time>
      </a>
      <div class="event-info">
        <h3><a href="${detailsUrl}">${event.title}</a></h3>
        <p>${event.venue} · ${event.time || "9:00 AM"}</p>
        <div class="progress">
          <i style="width:${percentFilled}%;${seatsLeft === 0 ? "background:#fb414b" : ""}"></i>
        </div>
        <div class="event-meta">
          <span class="${seatsLeft === 0 ? "closed" : ""}">
            ${seatsLeft === 0 ? "Event full" : `${seatsLeft} of ${event.seats} seats left`}
          </span>
          ${seatsLeft
            ? `<a class="button gradient" href="register.html?event=${encodeURIComponent(event.title)}">Register</a>`
            : '<button class="button" disabled>Closed</button>'
        }
        </div>
      </div>
    </article>`;
}
const eventDescriptions = {
    "Hackathon 2026": {
        about: "A 24-hour coding contest where teams build a working project around a given theme. Mentors guide each team, and the best projects win cash prizes and certificates.",
        schedule: [
            ["9:00 AM", "Check-in and opening talk"],
            ["10:00 AM", "Problem statements announced, coding begins"],
            ["6:00 PM", "Mentor round and progress check"],
            ["Next day", "Final demos and prize ceremony"]
        ],
        eligibility: "All B.Tech students",
        teamSize: "2 to 4 members",
        deadline: "3 Nov 2026"
    },
    "Cloud Workshop": {
        about: "A hands-on workshop introducing cloud computing, deployment, and practical tools. Bring a laptop and learn by building with guidance from mentors.",
        schedule: [
            ["2:00 PM", "Welcome and cloud fundamentals"],
            ["2:30 PM", "Guided deployment workshop"],
            ["4:00 PM", "Hands-on project"],
            ["5:00 PM", "Questions and wrap-up"]
        ],
        eligibility: "All college students",
        teamSize: "Individual registration",
        deadline: "9 Nov 2026"
    },
    "AI in Healthcare": {
        about: "Explore how artificial intelligence supports healthcare through talks and examples covering responsible use, medical data, and emerging applications.",
        schedule: [
            ["11:00 AM", "Opening remarks"],
            ["11:15 AM", "AI applications in healthcare"],
            ["12:00 PM", "Case studies and discussion"],
            ["12:45 PM", "Questions and closing"]
        ],
        eligibility: "All college students",
        teamSize: "Individual registration",
        deadline: "13 Nov 2026"
    },
    "Cultural Fest": {
        about: "Celebrate campus creativity with performances, music, food, and activities hosted by student clubs.",
        schedule: [
            ["5:00 PM", "Gates open"],
            ["5:30 PM", "Student performances"],
            ["7:00 PM", "Live music and activities"],
            ["9:00 PM", "Closing celebration"]
        ],
        eligibility: "All college students",
        teamSize: "Individual registration",
        deadline: "19 Nov 2026"
    }
};

function renderEventDetails() {
    const titleElement = document.getElementById("detailTitle");
    if (!titleElement) return;

    const requestedTitle = new URLSearchParams(window.location.search).get("title");
    const events = getEvents();
    const event = events.find(item => item.title === requestedTitle) || events[0];

    if (!event) {
        titleElement.textContent = "No events available";
        return;
    }

    const extra = eventDescriptions[event.title] || {
        about: `${event.title} is a campus ${event.category.toLowerCase()} hosted at ${event.venue}. Check the schedule and reserve a seat while registration is open.`,
        schedule: [
            [event.time || "9:00 AM", "Check-in and welcome"],
            ["Next", "Main event activities"],
            ["Closing", "Wrap-up and announcements"]
        ],
        eligibility: "All college students",
        teamSize: "Individual registration",
        deadline: `${event.date} ${event.month} 2026`
    };

    const seatsLeft = Math.max(0, Number(event.seats) - Number(event.filled));
    const fillPercent = event.seats
        ? Math.min(100, event.filled / event.seats * 100)
        : 0;

    document.title = `${event.title} | CampusEvents`;
    titleElement.textContent = event.title;
    document.getElementById("detailCategory").textContent = event.category;
    document.getElementById("detailDate").textContent = `${event.date} ${event.month} 2026`;
    document.getElementById("detailTime").textContent = `${event.time || "9:00 AM"} onwards`;
    document.getElementById("detailVenue").textContent = event.venue;
    document.getElementById("detailAbout").textContent = extra.about;

    document.getElementById("detailSchedule").innerHTML = extra.schedule
        .map(([time, item]) => `<b>${time}</b><span>${item}</span>`)
        .join("");

    document.getElementById("detailEligibility").textContent = extra.eligibility;
    document.getElementById("detailTeamSize").textContent = extra.teamSize;
    document.getElementById("detailDeadline").textContent = extra.deadline;
    document.getElementById("detailContact").textContent =
        event.contact || "events@college.edu";
    document.getElementById("detailSeats").textContent = seatsLeft;
    document.getElementById("detailSeatTotal").textContent =
        `seat${seatsLeft === 1 ? "" : "s"} left out of ${event.seats}`;
    document.getElementById("detailProgress").style.width = `${fillPercent}%`;

    const registerLink = document.getElementById("detailRegister");
    registerLink.href = `register.html?event=${encodeURIComponent(event.title)}`;

    if (seatsLeft === 0) {
        registerLink.textContent = "Event full";
        registerLink.classList.add("disabled");
        registerLink.setAttribute("aria-disabled", "true");
        registerLink.removeAttribute("href");
    }
}

function populateRegistrationEvents() {
    const select = document.getElementById("regEvent");
    if (!select) return;

    const events = getEvents();

    select.innerHTML = events.map(event =>
        `<option value="${event.title}">${event.title} · ${event.date} ${event.month}</option>`
    ).join("");

    const requestedTitle = new URLSearchParams(window.location.search).get("event");

    if (requestedTitle && events.some(event => event.title === requestedTitle)) {
        select.value = requestedTitle;
    }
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
    renderHome();
    renderManage();
    renderEventDetails();
    populateRegistrationEvents();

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

            const eventTitle = document.getElementById("regEvent").value;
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
window.printTicket = () => {
    const ticket = document.getElementById("ticketCard");
    if (!ticket) {
        alert("Ticket not found.");
        return;
    }

    const printableTicket = ticket.cloneNode(true);
    const qrImage = printableTicket.querySelector("#ticketQR img");
    const qrCanvas = printableTicket.querySelector("#ticketQR canvas");

    if (qrImage) qrImage.style.display = "block";
    if (qrCanvas) qrCanvas.style.display = "none";

    const printWindow = window.open("", "campusTicket", "width=700,height=600");
    if (!printWindow) {
        alert("Allow pop-ups to print your ticket.");
        return;
    }

    printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>CampusEvents ticket</title>
        <style>
          @page { size: A6 portrait; margin: 8mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #17143f; font: 14px Arial, sans-serif; }
          .ticket-card {
            width: 100%;
            border: 2px dashed #cfc8ff;
            border-radius: 18px;
            overflow: hidden;
            background: #fff;
            page-break-inside: avoid;
          }
          .ticket-heading {
            padding: 18px;
            color: #fff;
            background: linear-gradient(100deg, #624cff, #f15ca6);
          }
          .ticket-heading h2 { margin: 0 0 8px; }
          .ticket-card dl {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            padding: 18px;
            margin: 0;
          }
          .ticket-card dt { color: #68719b; }
          .ticket-card dd { margin: 4px 0 0; font-weight: 700; }
          .ticket-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 18px;
            border-top: 1px dashed #e4e1ff;
          }
          .success {
            margin: 0;
            padding: 8px 14px;
            border-radius: 20px;
            background: #cef7e6;
            color: #008865;
            font-weight: 700;
          }
          #ticketQR img { display: block !important; width: 90px; height: 90px; }
          #ticketQR canvas { display: none !important; }
        </style>
      </head>
      <body>
        ${printableTicket.outerHTML}
        <script>
          window.onload = () => setTimeout(() => window.print(), 250);
          window.onafterprint = () => window.close();
        <\/script>
      </body>
    </html>
  `);

    printWindow.document.close();
};
