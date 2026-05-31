const page = document.body.dataset.page || "";

const icon = {
  dashboard: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 13h7V4H4v9Zm9 7h7V4h-7v16ZM4 20h7v-5H4v5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  book: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Zm0 0v17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calendar: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  chart: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19h16M8 16v-5M13 16V8M18 16v-9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  settings: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.04.04-2.78 2.78-.04-.04A1.8 1.8 0 0 0 15 19.4a1.8 1.8 0 0 0-1 .6V20h-4v-.01a1.8 1.8 0 0 0-1-.59 1.8 1.8 0 0 0-1.98.36l-.04.04-2.78-2.78.04-.04A1.8 1.8 0 0 0 4.6 15a1.8 1.8 0 0 0-.6-1H4v-4h.01a1.8 1.8 0 0 0 .59-1 1.8 1.8 0 0 0-.36-1.98l-.04-.04L6.98 4.2l.04.04A1.8 1.8 0 0 0 9 4.6a1.8 1.8 0 0 0 1-.6V4h4v.01a1.8 1.8 0 0 0 1 .59 1.8 1.8 0 0 0 1.98-.36l.04-.04 2.78 2.78-.04.04A1.8 1.8 0 0 0 19.4 9c.25.34.46.68.6 1h.01v4H20a1.8 1.8 0 0 0-.6 1Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  search: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

document.addEventListener("DOMContentLoaded", () => {
  hydrateIcons();
  initTheme();
  initSidebar();
  initReveals();
  initRipples();
  initCounters();
  initAccordions();
  initAuthValidation();
  initModals();
  initSubjectTable();
  initPlannerTabs();
  initSettingsForms();
  initParallax();
  initCharts(page);
});

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icon[node.dataset.icon] || "";
  });
}

function initTheme() {
  const saved = localStorage.getItem("ssp-theme");
  if (saved === "dark") document.documentElement.dataset.theme = "dark";
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark" ? "true" : "false");
    button.addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme === "dark";
      document.documentElement.dataset.theme = isDark ? "" : "dark";
      localStorage.setItem("ssp-theme", isDark ? "light" : "dark");
      document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => {
        toggle.setAttribute("aria-pressed", isDark ? "false" : "true");
      });
    });
  });
}

function initSidebar() {
  document.querySelectorAll("[data-sidebar-toggle]").forEach((button) => {
    button.addEventListener("click", () => document.body.classList.toggle("sidebar-collapsed"));
  });
  document.querySelectorAll("[data-mobile-menu]").forEach((button) => {
    button.addEventListener("click", () => document.body.classList.toggle("nav-open"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.body.classList.remove("nav-open");
      closeModal();
    }
  });
}

function initReveals() {
  const nodes = [...document.querySelectorAll("[data-reveal]")];
  if (!nodes.length) return;
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  nodes.forEach((node, index) => {
    node.style.setProperty("--i", index % 6);
    observer.observe(node);
  });
}

function initRipples() {
  document.querySelectorAll(".btn, .icon-btn, .social-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.className = "ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

function initCounters() {
  const counters = [...document.querySelectorAll("[data-count]")];
  if (!counters.length) return;
  const animate = (node) => {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });
  counters.forEach((counter) => observer.observe(counter));
}

function initAccordions() {
  document.querySelectorAll("[data-accordion]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
}

function initAuthValidation() {
  document.querySelectorAll("[data-auth-form], [data-settings-form], [data-subject-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const errors = validateForm(form);
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent = errors.length ? errors[0] : "Looks good. Frontend validation passed.";
        status.className = `form-status ${errors.length ? "error" : "success"}`;
      }
    });
  });
}

function validateForm(form) {
  const errors = [];
  form.querySelectorAll("[required]").forEach((field) => {
    const status = form.querySelector(`[data-field-status="${field.name}"]`);
    let message = "";
    if (!field.value.trim()) message = "This field is required.";
    if (!message && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) message = "Use a valid email address.";
    if (!message && field.type === "password" && field.value.length < 8) message = "Use at least 8 characters.";
    if (!message && field.name === "confirmPassword") {
      const password = form.querySelector("[name='password']");
      if (password && password.value !== field.value) message = "Passwords do not match.";
    }
    if (status) {
      status.textContent = message;
      status.className = `field-status ${message ? "error" : "success"}`;
    }
    if (message) errors.push(message);
  });
  return errors;
}

function initModals() {
  document.querySelectorAll("[data-modal-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const modal = document.querySelector(button.dataset.modalOpen);
      if (!modal) return;
      modal.classList.add("is-open");
      modal.querySelector("input, select, textarea, button")?.focus();
    });
  });
  document.querySelectorAll("[data-modal-close]").forEach((button) => button.addEventListener("click", closeModal));
  document.querySelectorAll(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  });
}

function closeModal() {
  document.querySelectorAll(".modal-backdrop.is-open").forEach((modal) => modal.classList.remove("is-open"));
}

function initSubjectTable() {
  const table = document.querySelector("[data-subject-table]");
  if (!table) return;
  const search = document.querySelector("#subject-search");
  const filter = document.querySelector("#subject-filter");
  const sort = document.querySelector("#subject-sort");
  const count = document.querySelector("[data-result-count]");
  const rows = [...table.querySelectorAll(".subject-row")];

  const update = () => {
    const query = (search?.value || "").toLowerCase();
    const difficulty = filter?.value || "all";
    const sortBy = sort?.value || "exam";
    const sorted = rows.sort((a, b) => {
      if (sortBy === "progress") return Number(b.dataset.progress) - Number(a.dataset.progress);
      if (sortBy === "subject") return a.dataset.subject.localeCompare(b.dataset.subject);
      return new Date(a.dataset.exam) - new Date(b.dataset.exam);
    });
    sorted.forEach((row) => table.querySelector("tbody").appendChild(row));
    let visible = 0;
    rows.forEach((row) => {
      const matchesText = row.dataset.subject.toLowerCase().includes(query);
      const matchesDifficulty = difficulty === "all" || row.dataset.difficulty === difficulty;
      const show = matchesText && matchesDifficulty;
      row.style.display = show ? "" : "none";
      if (show) visible += 1;
    });
    if (count) count.textContent = `${visible} subjects shown`;
  };

  [search, filter, sort].forEach((control) => control?.addEventListener("input", update));
  update();
}

function initPlannerTabs() {
  document.querySelectorAll("[data-plan-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.planTab;
      document.querySelectorAll("[data-plan-tab]").forEach((node) => node.classList.toggle("active", node === tab));
      document.querySelectorAll("[data-plan-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.planPanel === target));
    });
  });
}

function initSettingsForms() {
  document.querySelectorAll("[data-live-value]").forEach((input) => {
    const target = document.querySelector(input.dataset.liveValue);
    const update = () => {
      if (target) target.textContent = input.value;
    };
    input.addEventListener("input", update);
    update();
  });
}

function initParallax() {
  const items = document.querySelectorAll("[data-parallax]");
  if (!items.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("scroll", () => {
    const offset = window.scrollY * 0.04;
    items.forEach((item, index) => {
      item.style.transform = `translateY(${(index % 2 ? -offset : offset)}px)`;
    });
  }, { passive: true });
}

function initCharts(currentPage) {
  if (typeof Chart === "undefined") return;
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
  if (currentPage === "dashboard") {
    makeBar("studyHoursChart", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], [3, 4.5, 2.5, 5, 4, 6, 3.5], "Hours", "#4338CA");
    makeDoughnut("readinessChart", ["Ready", "Needs work"], [76, 24], ["#10B981", "#E2E8F0"]);
    makeRadar("subjectProgressChart", ["Math", "Physics", "Chem", "English", "CS"], [82, 64, 72, 88, 78]);
    makeLine("productivityChart", ["W1", "W2", "W3", "W4", "W5"], [58, 64, 69, 77, 84], "Focus score", "#06B6D4");
  }
  if (currentPage === "analytics") {
    makeBar("analyticsHoursChart", ["Week 1", "Week 2", "Week 3", "Week 4"], [21, 27, 31, 34], "Study hours", "#2563EB");
    makeBar("subjectProgressChart", ["Math", "Physics", "Chem", "English", "CS"], [82, 64, 72, 88, 78], "Progress %", "#10B981");
    makeDoughnut("examReadinessChart", ["High", "Medium", "At risk"], [54, 32, 14], ["#10B981", "#F59E0B", "#EF4444"]);
    makeLine("productivityTrendChart", ["Jan", "Feb", "Mar", "Apr", "May"], [61, 68, 72, 79, 86], "Productivity", "#4338CA");
  }
}

function chartOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1100, easing: "easeOutQuart" },
    plugins: { legend: { labels: { usePointStyle: true, boxWidth: 8 } } },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, grid: { color: "rgba(148,163,184,.18)" } }
    }
  };
}

function makeBar(id, labels, data, label, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  new Chart(canvas, {
    type: "bar",
    data: { labels, datasets: [{ label, data, backgroundColor: color, borderRadius: 10 }] },
    options: chartOptions()
  });
}

function makeLine(id, labels, data, label, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  new Chart(canvas, {
    type: "line",
    data: { labels, datasets: [{ label, data, borderColor: color, backgroundColor: `${color}22`, fill: true, tension: 0.42, pointRadius: 4 }] },
    options: chartOptions()
  });
}

function makeDoughnut(id, labels, data, colors) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  new Chart(canvas, {
    type: "doughnut",
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: "72%", animation: { duration: 1100 }, plugins: { legend: { position: "bottom" } } }
  });
}

function makeRadar(id, labels, data) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  new Chart(canvas, {
    type: "radar",
    data: { labels, datasets: [{ label: "Completion", data, borderColor: "#4338CA", backgroundColor: "rgba(67,56,202,.16)", pointBackgroundColor: "#4338CA" }] },
    options: { responsive: true, maintainAspectRatio: false, scales: { r: { beginAtZero: true, max: 100, grid: { color: "rgba(148,163,184,.18)" } } } }
  });
}
