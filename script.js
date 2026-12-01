/* =====================================================
   CAMPUSX LPU - PREMIUM EVENT MANAGEMENT SYSTEM
   Complete JavaScript
===================================================== */

"use strict";

// =====================================================
// 1. ADMIN LOGIN DETAILS
// =====================================================

const ADMIN_EMAIL = "admin@campusx.com";
const ADMIN_PASSWORD = "admin123";

// =====================================================
// 2. LOCAL STORAGE KEYS
// =====================================================

const KEYS = {
    events: "campusx_lpu_events_v2",
    users: "campusx_lpu_users_v2",
    registrations: "campusx_lpu_registrations_v2",
    currentUser: "campusx_lpu_current_user_v2"
};

// =====================================================
// 3. DEFAULT EVENTS
// =====================================================

const defaultEvents = [
    {
        id: "EV001",
        name: "LPU Tech Innovation Summit",
        category: "Technology",
        date: "2026-12-10",
        venue: "University Auditorium",
        description: "Explore new technologies, artificial intelligence, innovation and the future of technology.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900"
    },
    {
        id: "EV002",
        name: "Campus Music Night",
        category: "Music",
        date: "2026-12-12",
        venue: "Open Air Theatre",
        description: "Enjoy an energetic evening filled with music, performances and unforgettable campus moments.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900"
    },
    {
        id: "EV003",
        name: "Inter College Sports Meet",
        category: "Sports",
        date: "2026-12-15",
        venue: "University Sports Complex",
        description: "Celebrate teamwork and sportsmanship through exciting inter-college sporting activities.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900"
    },
    {
        id: "EV004",
        name: "Creative Design Workshop",
        category: "Workshop",
        date: "2026-12-18",
        venue: "Design Studio",
        description: "Discover creative thinking, visual design and practical design skills.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900"
    },
    {
        id: "EV005",
        name: "Campus Cultural Fest",
        category: "Cultural",
        date: "2026-12-20",
        venue: "University Ground",
        description: "Celebrate culture, creativity, dance, music and the diverse talents of students.",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
    },
    {
        id: "EV006",
        name: "AI & Coding Bootcamp",
        category: "Technology",
        date: "2026-12-22",
        venue: "Computer Lab",
        description: "Learn programming, artificial intelligence basics and problem-solving skills.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
    },
    {
        id: "EV007",
        name: "LPU Startup Pitch Day",
        category: "Business",
        date: "2026-12-24",
        venue: "Business School",
        description: "Present creative startup ideas and explore entrepreneurship and innovation.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900"
    },
    {
        id: "EV008",
        name: "Web Development Challenge",
        category: "Competition",
        date: "2026-12-26",
        venue: "Computer Science Block",
        description: "Showcase your HTML, CSS and JavaScript skills by building creative web projects.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
    },
    {
        id: "EV009",
        name: "Photography Exhibition",
        category: "Cultural",
        date: "2026-12-28",
        venue: "Exhibition Hall",
        description: "Share your photography and explore visual storytelling.",
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900"
    },
    {
        id: "EV010",
        name: "Robotics Innovation Challenge",
        category: "Technology",
        date: "2027-01-05",
        venue: "Innovation Lab",
        description: "Explore robotics, engineering concepts and creative problem-solving challenges.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900"
    },
    {
        id: "EV011",
        name: "Dance Competition",
        category: "Cultural",
        date: "2027-01-08",
        venue: "Open Air Theatre",
        description: "Show your talent through individual and group dance performances.",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900"
    },
    {
        id: "EV012",
        name: "Entrepreneurship Workshop",
        category: "Business",
        date: "2027-01-12",
        venue: "Management Block",
        description: "Explore business ideas, leadership, teamwork and entrepreneurship.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
    },
    {
        id: "EV013",
        name: "E-Sports Tournament",
        category: "Competition",
        date: "2027-01-15",
        venue: "Indoor Activity Centre",
        description: "A friendly gaming competition focused on teamwork and strategy.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900"
    },
    {
        id: "EV014",
        name: "Environmental Awareness Drive",
        category: "Workshop",
        date: "2027-01-18",
        venue: "University Campus",
        description: "Join an awareness activity focused on sustainability and a greener campus.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900"
    },
    {
        id: "EV015",
        name: "Photography & Filmmaking Workshop",
        category: "Workshop",
        date: "2027-01-22",
        venue: "Media Studio",
        description: "Explore photography, video storytelling and the fundamentals of filmmaking.",
        image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=900"
    }
];

// =====================================================
// 4. STORAGE HELPERS
// =====================================================

const $ = id => document.getElementById(id);

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Storage error:", error);
        return fallback;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Could not save data:", error);
        showToast("Storage error. Please check browser storage.");
    }
}

let events = loadData(KEYS.events, defaultEvents);
let users = loadData(KEYS.users, []);
let registrations = loadData(KEYS.registrations, []);
let currentUser = loadData(KEYS.currentUser, null);

if (!Array.isArray(events) || events.length === 0) {
    events = [...defaultEvents];
}

if (!Array.isArray(users)) users = [];
if (!Array.isArray(registrations)) registrations = [];

function saveEvents() {
    saveData(KEYS.events, events);
}

function saveUsers() {
    saveData(KEYS.users, users);
}

function saveRegistrations() {
    saveData(KEYS.registrations, registrations);
}

function saveCurrentUser() {
    saveData(KEYS.currentUser, currentUser);
}

saveEvents();

// =====================================================
// 5. GENERAL HELPERS
// =====================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(value) {
    if (!value) return "Date to be announced";

    const date = new Date(value + "T00:00:00");

    if (isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function makeId(prefix) {
    return prefix + Date.now() +
        Math.random().toString(36).slice(2, 7);
}

function isAdmin() {
    return currentUser?.role === "admin";
}

function isStudent() {
    return currentUser?.role === "student";
}

function showToast(message) {
    const toast = $("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function openModal(id) {
    const modal = $(id);
    if (modal) modal.classList.add("show");
}

function closeModal(id) {
    const modal = $(id);
    if (modal) modal.classList.remove("show");
}

function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
}

function setHTML(id, value) {
    const element = $(id);
    if (element) element.innerHTML = value;
}

// =====================================================
// 6. AUTHENTICATION MODAL
// =====================================================

function openAuthModal() {
    setAuthMode("login");
    openModal("authModal");
}

function setAuthMode(mode) {
    const signup = mode === "signup";

    if ($("signupFields")) $("signupFields").hidden = !signup;
    if ($("loginEmail")) $("loginEmail").hidden = signup;

    if ($("loginPassword")) {
        $("loginPassword").hidden = false;
        $("loginPassword").placeholder = signup
            ? "Create Password"
            : "Password";

        $("loginPassword").required = true;
    }

    if ($("fullName")) $("fullName").required = signup;
    if ($("registrationNumber")) {
        $("registrationNumber").required = signup;
    }
    if ($("signupEmail")) $("signupEmail").required = signup;
    if ($("confirmPassword")) {
        $("confirmPassword").required = signup;
    }
    if ($("loginEmail")) $("loginEmail").required = !signup;

    setText(
        "authTitle",
        signup ? "Create Student Account" : "Student Login"
    );

    setText(
        "authSubmitBtn",
        signup ? "Create Account" : "Login"
    );

    setText(
        "switchAuthBtn",
        signup
            ? "Already registered? Login"
            : "New student? Create an account"
    );

    if ($("authForm")) {
        $("authForm").reset();
        $("authForm").dataset.mode = mode;
    }
}

// =====================================================
// 7. STUDENT SIGNUP
// =====================================================

function signupStudent() {
    const name = $("fullName")?.value.trim() || "";
    const regNumber = $("registrationNumber")?.value.trim() || "";
    const email = $("signupEmail")?.value.trim().toLowerCase() || "";
    const password = $("loginPassword")?.value || "";
    const confirmPassword = $("confirmPassword")?.value || "";

    if (!name || !regNumber || !email || !password || !confirmPassword) {
        showToast("Please fill all 5 fields.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Enter a valid email address.");
        return;
    }

    if (password.length < 6) {
        showToast("Password must have at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showToast("Passwords do not match.");
        return;
    }

    if (users.some(user => user.email === email)) {
        showToast("This email is already registered.");
        return;
    }

    if (users.some(user =>
        String(user.regNumber || "").toLowerCase() === regNumber.toLowerCase()
    )) {
        showToast("Registration number already exists.");
        return;
    }

    const newUser = {
        id: makeId("STU"),
        name,
        regNumber,
        email,
        password,
        role: "student"
    };

    users.push(newUser);
    saveUsers();

    currentUser = newUser;
    saveCurrentUser();

    closeModal("authModal");
    updateInterface();

    showToast("Account created successfully!");
}

// =====================================================
// 8. LOGIN
// =====================================================

function loginUser() {
    const email = $("loginEmail")?.value.trim().toLowerCase() || "";
    const password = $("loginPassword")?.value || "";

    if (!email || !password) {
        showToast("Enter email and password.");
        return;
    }

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        currentUser = {
            id: "CAMPUSX_ADMIN",
            name: "CampusX Administrator",
            email: ADMIN_EMAIL,
            role: "admin"
        };

        saveCurrentUser();
        closeModal("authModal");
        updateInterface();

        showToast("Admin login successful!");
        return;
    }

    const user = users.find(item =>
        item.email === email && item.password === password
    );

    if (!user) {
        showToast("Incorrect email or password.");
        return;
    }

    currentUser = user;
    saveCurrentUser();

    closeModal("authModal");
    updateInterface();

    showToast("Welcome back, " + user.name + "!");
}

// =====================================================
// 9. AUTH FORM SUBMIT
// =====================================================

if ($("authForm")) {
    $("authForm").addEventListener("submit", function(event) {
        event.preventDefault();

        if (this.dataset.mode === "signup") {
            signupStudent();
        } else {
            loginUser();
        }
    });
}

// =====================================================
// 10. RENDER EVENTS
// =====================================================

function renderEvents() {
    const grid = $("eventsGrid");
    if (!grid) return;

    const search = $("eventSearch")?.value.toLowerCase().trim() || "";
    const category = $("categoryFilter")?.value || "all";

    const filtered = events.filter(event => {
        const text = (
            event.name + " " +
            event.description + " " +
            event.venue + " " +
            event.category
        ).toLowerCase();

        return text.includes(search) &&
            (category === "all" || event.category === category);
    });

    grid.innerHTML = filtered.map(event => `
        <article class="event-card">

            <img
                src="${escapeHTML(event.image)}"
                alt="${escapeHTML(event.name)}"
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900'"
            >

            <div class="event-card-content">

                <span class="event-category">
                    ${escapeHTML(event.category)}
                </span>

                <h3>${escapeHTML(event.name)}</h3>

                <p>${escapeHTML(event.description)}</p>

                <div class="event-meta">
                    <span>📅 ${formatDate(event.date)}</span>
                    <span>📍 ${escapeHTML(event.venue)}</span>
                </div>

                <button
                    class="btn btn-primary"
                    data-action="details"
                    data-id="${escapeHTML(event.id)}"
                >
                    View Details
                </button>

            </div>
        </article>
    `).join("");

    if ($("noEventsMessage")) {
        $("noEventsMessage").hidden = filtered.length > 0;
    }

    setText("eventCount", events.length + "+");
}

// =====================================================
// 11. EVENT DETAILS
// =====================================================

function showEventDetails(id) {
    const event = events.find(item => item.id === id);
    if (!event) return;

    const registered = registrations.some(record =>
        record.eventId === id &&
        record.userId === currentUser?.id
    );

    setHTML("eventDetails", `
        <img
            src="${escapeHTML(event.image)}"
            alt="${escapeHTML(event.name)}"
        >

        <span class="event-category">
            ${escapeHTML(event.category)}
        </span>

        <h2>${escapeHTML(event.name)}</h2>

        <p>
            📅 <strong>Date:</strong>
            ${formatDate(event.date)}
        </p>

        <p>
            📍 <strong>Venue:</strong>
            ${escapeHTML(event.venue)}
        </p>

        <p>${escapeHTML(event.description)}</p>

        <button
            class="btn btn-primary"
            id="detailRegisterBtn"
            ${registered ? "disabled" : ""}
        >
            ${registered ? "Already Registered" : "Register for Event"}
        </button>
    `);

    if ($("detailRegisterBtn")) {
        $("detailRegisterBtn").addEventListener("click", () => {
            registerForEvent(id);
        });
    }

    openModal("eventModal");
}

// =====================================================
// 12. EVENT REGISTRATION
// =====================================================

function registerForEvent(eventId) {
    if (!currentUser) {
        closeModal("eventModal");
        openAuthModal();
        showToast("Please login before registering.");
        return;
    }

    if (!isStudent()) {
        showToast("Admin cannot register for events.");
        return;
    }

    const event = events.find(item => item.id === eventId);
    if (!event) return;

    const alreadyRegistered = registrations.some(record =>
        record.eventId === eventId &&
        record.userId === currentUser.id
    );

    if (alreadyRegistered) {
        showToast("You have already registered.");
        return;
    }

    registrations.push({
        id: makeId("REG"),
        userId: currentUser.id,
        eventId,
        registeredAt: new Date().toISOString(),
        status: "Registered"
    });

    saveRegistrations();

    closeModal("eventModal");
    updateInterface();

    showToast("Successfully registered!");
}

// =====================================================
// 13. STUDENT DASHBOARD
// =====================================================

function renderStudentDashboard() {
    const profile = $("studentProfile");
    const list = $("studentRegistrations");

    if (!isStudent()) {
        if (profile) profile.hidden = true;

        if (list) {
            list.innerHTML = `
                <p class="empty-message">
                    Please login to view your registrations.
                </p>
            `;
        }

        return;
    }

    if (profile) profile.hidden = false;

    setText("studentWelcome", "Welcome, " + currentUser.name + "!");
    setText(
        "studentRegNumber",
        "Registration Number: " + currentUser.regNumber
    );

    const mine = registrations
        .filter(record => record.userId === currentUser.id)
        .sort((a, b) =>
            new Date(b.registeredAt) - new Date(a.registeredAt)
        );

    if (!list) return;

    if (mine.length === 0) {
        list.innerHTML = `
            <p class="empty-message">
                You have not registered for any events yet.
            </p>
        `;
        return;
    }

    list.innerHTML = mine.map(record => {
        const event = events.find(item => item.id === record.eventId);
        if (!event) return "";

        return `
            <div class="registration-item">

                <h3>${escapeHTML(event.name)}</h3>

                <p>📅 ${formatDate(event.date)}</p>

                <p>📍 ${escapeHTML(event.venue)}</p>

                <span class="status-registered">
                    Registered
                </span>

                <br><br>

                <button
                    class="btn btn-outline"
                    data-action="cancel"
                    data-id="${escapeHTML(record.id)}"
                >
                    Cancel Registration
                </button>

            </div>
        `;
    }).join("");
}

// =====================================================
// 14. CANCEL REGISTRATION
// =====================================================

function cancelRegistration(id) {
    if (!isStudent()) return;

    const record = registrations.find(item =>
        item.id === id && item.userId === currentUser.id
    );

    if (!record) return;

    if (!confirm("Cancel this event registration?")) return;

    registrations = registrations.filter(item => item.id !== id);

    saveRegistrations();
    updateInterface();

    showToast("Registration cancelled.");
}

// =====================================================
// 15. ADMIN DASHBOARD
// =====================================================

function renderAdminDashboard() {
    if (!isAdmin()) return;

    const upcomingEvents = getUpcomingEvents();

    setText("adminEventCount", events.length);
    setText("adminStudentCount", users.length);
    setText("adminRegistrationCount", registrations.length);
    setText("adminUpcomingCount", upcomingEvents.length);

    renderAdminEvents();
    renderAdminRegistrationTable();

    renderRegistrationChart();
    renderCategoryAnalytics();
    renderEventPerformance();
    renderUpcomingEvents();
    renderRecentActivity();
}

// =====================================================
// 16. UPCOMING EVENTS HELPER
// =====================================================

function getUpcomingEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return events
        .filter(event => {
            const eventDate = new Date(event.date + "T00:00:00");
            return !isNaN(eventDate.getTime()) && eventDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date));
}

// =====================================================
// 17. ADMIN EVENTS LIST
// =====================================================

function renderAdminEvents() {
    const container = $("adminEventsList");
    if (!container) return;

    if (events.length === 0) {
        container.innerHTML = `
            <p class="empty-message">No events available.</p>
        `;
        return;
    }

    container.innerHTML = events.map(event => `
        <div class="admin-event-item">

            <div>
                <h4>${escapeHTML(event.name)}</h4>

                <p>
                    ${escapeHTML(event.category)}
                    · ${formatDate(event.date)}
                </p>
            </div>

            <div class="admin-event-actions">

                <button
                    data-action="edit-event"
                    data-id="${escapeHTML(event.id)}"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    data-action="delete-event"
                    data-id="${escapeHTML(event.id)}"
                >
                    Delete
                </button>

            </div>
        </div>
    `).join("");
}

// =====================================================
// 18. ADMIN REGISTRATION TABLE
// =====================================================

function renderAdminRegistrationTable() {
    const table = $("adminRegistrationsTable");
    if (!table) return;

    const search = $("adminSearch")?.value.toLowerCase().trim() || "";
    const rows = [];

    users.forEach(user => {
        events.forEach(event => {
            const record = registrations.find(item =>
                item.userId === user.id &&
                item.eventId === event.id
            );

            const text = (
                user.name + " " +
                user.regNumber + " " +
                user.email + " " +
                event.name
            ).toLowerCase();

            if (!text.includes(search)) return;

            const registered = Boolean(record);

            rows.push(`
                <tr>
                    <td>${escapeHTML(user.name)}</td>
                    <td>${escapeHTML(user.regNumber)}</td>
                    <td>${escapeHTML(user.email)}</td>
                    <td>${escapeHTML(event.name)}</td>
                    <td>
                        <span class="${
                            registered
                                ? "status-registered"
                                : "status-not-registered"
                        }">
                            ${registered ? "Registered" : "Not Registered"}
                        </span>
                    </td>
                </tr>
            `);
        });
    });

    table.innerHTML = rows.length
        ? rows.join("")
        : `<tr><td colspan="5">No student records available.</td></tr>`;
}

// =====================================================
// 19. MONTHLY REGISTRATION CHART
// =====================================================

function renderRegistrationChart() {
    const canvas = $("registrationChart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth || 600;
    const height = 260;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const now = new Date();
    const months = [];

    for (let i = 5; i >= 0; i--) {
        const date = new Date(
            now.getFullYear(),
            now.getMonth() - i,
            1
        );

        months.push({
            label: date.toLocaleDateString("en-IN", {
                month: "short"
            }),
            year: date.getFullYear(),
            month: date.getMonth(),
            count: 0
        });
    }

    registrations.forEach(record => {
        const date = new Date(record.registeredAt);
        if (isNaN(date.getTime())) return;

        const month = months.find(item =>
            item.month === date.getMonth() &&
            item.year === date.getFullYear()
        );

        if (month) month.count++;
    });

    const max = Math.max(...months.map(item => item.count), 1);

    const padding = {
        top: 22,
        right: 16,
        bottom: 38,
        left: 30
    };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    ctx.clearRect(0, 0, width, height);

    ctx.font = "11px Arial";
    ctx.textAlign = "right";
    ctx.fillStyle = "#9295a8";

    for (let i = 0; i <= 4; i++) {
        const y = padding.top + chartHeight - (chartHeight * i / 4);

        ctx.beginPath();
        ctx.strokeStyle = "rgba(130,130,150,0.15)";
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        ctx.fillText(
            Math.round(max * i / 4),
            padding.left - 8,
            y + 4
        );
    }

    const slotWidth = chartWidth / months.length;
    const barWidth = Math.min(28, slotWidth * 0.48);

    months.forEach((item, index) => {
        const barHeight = (item.count / max) * chartHeight;
        const x = padding.left +
            index * slotWidth +
            (slotWidth - barWidth) / 2;

        const y = padding.top + chartHeight - barHeight;

        const gradient = ctx.createLinearGradient(
            0, y, 0, padding.top + chartHeight
        );

        gradient.addColorStop(0, "#8b5cf6");
        gradient.addColorStop(1, "#3b82f6");

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.roundRect(
            x,
            y,
            barWidth,
            Math.max(barHeight, 3),
            6
        );
        ctx.fill();

        ctx.fillStyle = "#85889c";
        ctx.textAlign = "center";
        ctx.fillText(
            item.label,
            x + barWidth / 2,
            height - 12
        );

        if (item.count > 0) {
            ctx.fillStyle = "#55586d";
            ctx.fillText(
                item.count,
                x + barWidth / 2,
                Math.max(y - 8, 12)
            );
        }
    });
}

// =====================================================
// 20. CATEGORY ANALYTICS
// =====================================================

function renderCategoryAnalytics() {
    const container = $("categoryAnalytics");
    if (!container) return;

    if (events.length === 0) {
        container.innerHTML = `
            <p class="empty-message">No category data available.</p>
        `;
        return;
    }

    const categories = {};

    events.forEach(event => {
        categories[event.category] =
            (categories[event.category] || 0) + 1;
    });

    const total = events.length;

    container.innerHTML = Object.entries(categories)
        .sort((a, b) => b[1] - a[1])
        .map(([category, count]) => {
            const percent = Math.round((count / total) * 100);

            return `
                <div class="category-analytics-item">

                    <div class="category-analytics-info">
                        <span>${escapeHTML(category)}</span>
                        <strong>${count} events</strong>
                    </div>

                    <div class="analytics-progress">
                        <div
                            class="analytics-progress-fill"
                            style="width:${percent}%"
                        ></div>
                    </div>

                </div>
            `;
        }).join("");
}

// =====================================================
// 21. EVENT PERFORMANCE
// =====================================================

function renderEventPerformance() {
    const container = $("eventPerformanceList");
    if (!container) return;

    if (events.length === 0) {
        container.innerHTML = `
            <p class="empty-message">No event performance data.</p>
        `;
        return;
    }

    const performance = events.map(event => {
        const count = registrations.filter(record =>
            record.eventId === event.id
        ).length;

        return {
            ...event,
            count
        };
    }).sort((a, b) => b.count - a.count);

    const max = Math.max(
        ...performance.map(event => event.count),
        1
    );

    container.innerHTML = performance.slice(0, 6).map(event => {
        const percent = Math.round((event.count / max) * 100);

        return `
            <div class="performance-item">

                <div class="performance-info">
                    <strong>${escapeHTML(event.name)}</strong>
                    <span>${event.count} registrations</span>
                </div>

                <div class="analytics-progress">
                    <div
                        class="analytics-progress-fill"
                        style="width:${percent}%"
                    ></div>
                </div>

            </div>
        `;
    }).join("");
}

// =====================================================
// 22. UPCOMING EVENTS WIDGET
// =====================================================

function renderUpcomingEvents() {
    const container = $("adminUpcomingEvents");
    if (!container) return;

    const upcoming = getUpcomingEvents().slice(0, 5);

    if (upcoming.length === 0) {
        container.innerHTML = `
            <p class="empty-message">No upcoming events scheduled.</p>
        `;
        return;
    }

    container.innerHTML = upcoming.map(event => `
        <div class="upcoming-event-item">

            <div class="upcoming-date">
                <strong>
                    ${new Date(event.date + "T00:00:00")
                        .getDate()}
                </strong>

                <span>
                    ${new Date(event.date + "T00:00:00")
                        .toLocaleDateString("en-IN", { month: "short" })}
                </span>
            </div>

            <div class="upcoming-event-info">
                <strong>${escapeHTML(event.name)}</strong>
                <span>${escapeHTML(event.venue)}</span>
            </div>

        </div>
    `).join("");
}

// =====================================================
// 23. RECENT REGISTRATION ACTIVITY
// =====================================================

function renderRecentActivity() {
    const container = $("recentActivityList");
    if (!container) return;

    const recent = [...registrations]
        .sort((a, b) =>
            new Date(b.registeredAt) - new Date(a.registeredAt)
        )
        .slice(0, 6);

    if (recent.length === 0) {
        container.innerHTML = `
            <p class="empty-message">
                No registration activity yet.
            </p>
        `;
        return;
    }

    container.innerHTML = recent.map(record => {
        const user = users.find(item => item.id === record.userId);
        const event = events.find(item => item.id === record.eventId);

        if (!user || !event) return "";

        const date = record.registeredAt
            ? new Date(record.registeredAt).toLocaleString("en-IN", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit"
            })
            : "Recently";

        return `
            <div class="recent-activity-item">

                <div class="activity-avatar">
                    ${escapeHTML(user.name.charAt(0).toUpperCase())}
                </div>

                <div class="activity-info">
                    <strong>${escapeHTML(user.name)}</strong>
                    <span>
                        Registered for ${escapeHTML(event.name)}
                    </span>
                    <small>${date}</small>
                </div>

            </div>
        `;
    }).join("");
}

// =====================================================
// 24. ADD NEW EVENT
// =====================================================

function openAddEventForm() {
    if (!isAdmin()) return;

    if ($("manageEventForm")) $("manageEventForm").reset();

    if ($("editEventId")) $("editEventId").value = "";

    setText("manageEventTitle", "Add New Event");

    openModal("manageEventModal");
}

// =====================================================
// 25. EDIT EVENT
// =====================================================

function editEvent(id) {
    if (!isAdmin()) return;

    const event = events.find(item => item.id === id);
    if (!event) return;

    $("editEventId").value = event.id;
    $("newEventName").value = event.name;
    $("newEventCategory").value = event.category;
    $("newEventDate").value = event.date;
    $("newEventVenue").value = event.venue;
    $("newEventImage").value = event.image;
    $("newEventDescription").value = event.description;

    setText("manageEventTitle", "Edit Event");

    openModal("manageEventModal");
}

// =====================================================
// 26. SAVE EVENT
// =====================================================

function saveEvent(event) {
    event.preventDefault();

    if (!isAdmin()) return;

    const id = $("editEventId")?.value || "";

    const data = {
        id: id || makeId("EV"),
        name: $("newEventName")?.value.trim() || "",
        category: $("newEventCategory")?.value || "",
        date: $("newEventDate")?.value || "",
        venue: $("newEventVenue")?.value.trim() || "",
        image: $("newEventImage")?.value.trim() ||
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
        description: $("newEventDescription")?.value.trim() || ""
    };

    if (
        !data.name ||
        !data.category ||
        !data.date ||
        !data.venue ||
        !data.description
    ) {
        showToast("Please fill all event details.");
        return;
    }

    if (id) {
        events = events.map(item =>
            item.id === id ? data : item
        );

        showToast("Event updated successfully!");
    } else {
        events.push(data);
        showToast("New event added successfully!");
    }

    saveEvents();

    closeModal("manageEventModal");
    updateInterface();
}

// =====================================================
// 27. DELETE EVENT
// =====================================================

function deleteEvent(id) {
    if (!isAdmin()) return;

    const event = events.find(item => item.id === id);
    if (!event) return;

    if (!confirm("Delete " + event.name + "?")) return;

    events = events.filter(item => item.id !== id);

    registrations = registrations.filter(item =>
        item.eventId !== id
    );

    saveEvents();
    saveRegistrations();

    updateInterface();

    showToast("Event deleted successfully.");
}

// =====================================================
// 28. LOGOUT
// =====================================================

function logoutUser() {
    currentUser = null;
    saveCurrentUser();

    updateInterface();

    showToast("Logged out successfully.");
}

// =====================================================
// 29. UPDATE COMPLETE INTERFACE
// =====================================================

function updateInterface() {
    if ($("adminDashboard")) {
        $("adminDashboard").hidden = !isAdmin();
    }

    if ($("studentProfile")) {
        $("studentProfile").hidden = !isStudent();
    }

    if (isAdmin()) {
        setText("openAuthBtn", "Admin Panel");
    } else if (isStudent()) {
        setText("openAuthBtn", "My Account");
    } else {
        setText("openAuthBtn", "Login / Sign Up");
    }

    renderEvents();
    renderStudentDashboard();

    if (isAdmin()) {
        renderAdminDashboard();
    }

    setText("registrationCount", registrations.length);
}

// =====================================================
// 30. CONTACT FORM
// =====================================================

if ($("contactForm")) {
    $("contactForm").addEventListener("submit", function(event) {
        event.preventDefault();

        showToast("Thank you for contacting CampusX!");

        this.reset();
    });
}

// =====================================================
// 31. HEADER AUTH BUTTON
// =====================================================

if ($("openAuthBtn")) {
    $("openAuthBtn").addEventListener("click", () => {
        if (!currentUser) {
            openAuthModal();
        } else if (isAdmin()) {
            $("adminDashboard")?.scrollIntoView({
                behavior: "smooth"
            });
        } else {
            $("myRegistrations")?.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// =====================================================
// 32. MODAL BUTTONS
// =====================================================

if ($("closeAuthBtn")) {
    $("closeAuthBtn").addEventListener("click", () => {
        closeModal("authModal");
    });
}

if ($("closeEventBtn")) {
    $("closeEventBtn").addEventListener("click", () => {
        closeModal("eventModal");
    });
}

if ($("closeManageEventBtn")) {
    $("closeManageEventBtn").addEventListener("click", () => {
        closeModal("manageEventModal");
    });
}

if ($("switchAuthBtn")) {
    $("switchAuthBtn").addEventListener("click", () => {
        const mode = $("authForm").dataset.mode;

        setAuthMode(
            mode === "login" ? "signup" : "login"
        );
    });
}

// =====================================================
// 33. SEARCH AND FILTER
// =====================================================

if ($("eventSearch")) {
    $("eventSearch").addEventListener("input", renderEvents);
}

if ($("categoryFilter")) {
    $("categoryFilter").addEventListener("change", renderEvents);
}

if ($("adminSearch")) {
    $("adminSearch").addEventListener(
        "input",
        renderAdminRegistrationTable
    );
}

// =====================================================
// 34. ADMIN ACTION BUTTONS
// =====================================================

if ($("addEventBtn")) {
    $("addEventBtn").addEventListener("click", openAddEventForm);
}

if ($("manageEventForm")) {
    $("manageEventForm").addEventListener("submit", saveEvent);
}

// =====================================================
// 35. LOGOUT BUTTONS
// =====================================================

if ($("studentLogoutBtn")) {
    $("studentLogoutBtn").addEventListener("click", logoutUser);
}

if ($("adminLogoutBtn")) {
    $("adminLogoutBtn").addEventListener("click", logoutUser);
}

// =====================================================
// 36. GLOBAL EVENT BUTTON HANDLER
// =====================================================

document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === "details") {
        showEventDetails(id);
    }

    if (action === "cancel") {
        cancelRegistration(id);
    }

    if (action === "edit-event") {
        editEvent(id);
    }

    if (action === "delete-event") {
        deleteEvent(id);
    }
});

// =====================================================
// 37. CLOSE MODALS ON OUTSIDE CLICK
// =====================================================

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});

// =====================================================
// 38. CLOSE MODALS WITH ESCAPE KEY
// =====================================================

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal.show").forEach(modal => {
            modal.classList.remove("show");
        });
    }
});

// =====================================================
// 39. MOBILE NAVIGATION
// =====================================================

if ($("menuBtn")) {
    $("menuBtn").addEventListener("click", () => {
        $("navLinks")?.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        $("navLinks")?.classList.remove("active");
    });
});

// =====================================================
// 40. RESPONSIVE CHART
// =====================================================

let chartResizeTimer;

window.addEventListener("resize", () => {
    clearTimeout(chartResizeTimer);

    chartResizeTimer = setTimeout(() => {
        if (isAdmin()) {
            renderRegistrationChart();
        }
    }, 180);
});

// =====================================================
// 41. INITIALIZE CAMPUSX
// =====================================================

updateInterface();

console.log("CampusX LPU loaded successfully!");
