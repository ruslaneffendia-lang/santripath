/**
 * SantriPath (PetaSantri) - Logika Interaktif
 * Semua progres checklist & beasiswa tersimpan otomatis di localStorage browser.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CHECKLIST: "santripath_roadmap_checked_v1",
    SAVED_SCHOLARSHIPS: "santripath_saved_scholarships_v1",
    ACTIVE_TRACK: "santripath_active_track_v1"
  };

  // Safe localStorage wrappers
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Abaikan jika browser membatasi localStorage
    }
  }

  // HTML escaping helper for safety
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // App state
  const state = {
    activeTrack: readStorage(STORAGE_KEYS.ACTIVE_TRACK, "dalam-negeri"),
    checkedItems: readStorage(STORAGE_KEYS.CHECKLIST, {}),
    savedScholarships: readStorage(STORAGE_KEYS.SAVED_SCHOLARSHIPS, []),
    scholarshipFilter: "Semua",
    scholarshipQuery: "",
    mentorFilter: "Semua"
  };

  if (!ROADMAP_DATA[state.activeTrack]) {
    state.activeTrack = "dalam-negeri";
  }

  // Shared inline SVG icons
  const ICONS = {
    check: '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    calendar: '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    spark: '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    gift: '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/></svg>',
    external: '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    close: '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    whatsapp: '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    school: '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    clock: '<svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    download: '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    copy: '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    eye: '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    "file-text": '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>',
    award: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    "pen-tool": '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    "check-square": '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    reset: '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    tip: '<svg class="h-3.5 w-3.5 shrink-0 mt-0.5 text-amberWarm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  function bookmarkIcon(filled) {
    return filled
      ? '<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
      : '<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden", "toast-animate");
    void toast.offsetWidth; // trigger reflow for repeated animation
    toast.classList.add("toast-animate");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2600);
  }

  // Modal helpers
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    const anyOpen = document.querySelector(".modal-backdrop.flex");
    if (!anyOpen) {
      document.body.classList.remove("overflow-hidden");
    }
  }

  function initModals() {
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.getAttribute("data-close-modal"));
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.flex").forEach((m) => closeModal(m.id));
      }
    });
  }

  // ==================== ROADMAP PROGRESS & RENDERING ====================
  function getTrackStats(trackId) {
    const track = ROADMAP_DATA[trackId];
    let total = 0;
    let done = 0;
    track.phases.forEach((phase) => {
      phase.items.forEach((item) => {
        total += 1;
        if (state.checkedItems[item.id]) done += 1;
      });
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  }

  function updateGlobalProgress() {
    let totalAll = 0;
    let doneAll = 0;
    Object.keys(ROADMAP_DATA).forEach((trackId) => {
      const stats = getTrackStats(trackId);
      totalAll += stats.total;
      doneAll += stats.done;
    });
    const pctAll = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;

    const textEl = document.getElementById("hero-progress-text");
    const pctEl = document.getElementById("hero-progress-pct");
    if (textEl) textEl.textContent = `${doneAll} dari ${totalAll} langkah selesai`;
    if (pctEl) pctEl.textContent = `${pctAll}%`;
  }

  function updateTabStyles() {
    const tabs = document.querySelectorAll(".roadmap-tab");
    tabs.forEach((tab) => {
      const isActive = tab.dataset.track === state.activeTrack;
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.setAttribute("tabindex", isActive ? "0" : "-1");

      if (isActive) {
        tab.classList.add("bg-emeraldDeep", "text-white", "shadow-sm");
        tab.classList.remove("text-mutedInk", "hover:text-emeraldDeep", "hover:bg-sageSoft/70");
      } else {
        tab.classList.remove("bg-emeraldDeep", "text-white", "shadow-sm");
        tab.classList.add("text-mutedInk", "hover:text-emeraldDeep", "hover:bg-sageSoft/70");
      }
    });

    const panel = document.getElementById("roadmap-panel");
    if (panel) {
      panel.setAttribute("aria-labelledby", `tab-${state.activeTrack}`);
    }
  }

  function renderRoadmap() {
    const track = ROADMAP_DATA[state.activeTrack];
    const stats = getTrackStats(state.activeTrack);
    const summaryContainer = document.getElementById("roadmap-summary-card");
    const timelineContainer = document.getElementById("roadmap-timeline");

    updateTabStyles();
    updateGlobalProgress();

    if (summaryContainer) {
      const message =
        stats.pct === 100
          ? "MasyaAllah, semua langkah jalur ini selesai! Bismillah lanjut eksekusi & doa terbaik."
          : stats.pct > 0
            ? "Mantap, progresmu tersimpan otomatis. Lanjutkan pelan-pelan ya!"
            : "Belum ada yang dicentang. Mulai dari langkah pertama di bawah ini.";

      summaryContainer.innerHTML = `
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-2xl">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-emeraldDeep/10 px-2.5 py-0.5 text-[11px] font-bold text-emeraldDeep">${escapeHtml(track.badge)}</span>
              ${track.programs
                .map(
                  (p) =>
                    `<span class="rounded-full border border-lineSoft bg-white px-2.5 py-0.5 text-[11px] font-semibold text-mutedInk">${escapeHtml(p)}</span>`
                )
                .join("")}
            </div>
            <h3 class="mt-2.5 text-xl font-extrabold text-emeraldDeep sm:text-2xl">${escapeHtml(track.title)}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-mutedInk">${escapeHtml(track.summary)}</p>
          </div>

          <div class="w-full shrink-0 rounded-2xl border border-lineSoft bg-white p-4 shadow-sm lg:w-72">
            <div class="flex items-baseline justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wide text-mutedInk">Progres Jalur</span>
              <span class="text-lg font-extrabold text-emeraldDeep">${stats.pct}%</span>
            </div>
            <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sageSoft" role="progressbar" aria-valuenow="${stats.pct}" aria-valuemin="0" aria-valuemax="100">
              <div class="h-full rounded-full bg-gradient-to-r from-emeraldDeep to-emeraldBrand transition-all duration-300" style="width: ${stats.pct}%"></div>
            </div>
            <div class="mt-2 flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-emeraldDeep">${stats.done}/${stats.total} langkah selesai</span>
              ${
                stats.done > 0
                  ? `<button type="button" id="open-reset-modal-btn" class="inline-flex items-center gap-1 text-[11.5px] font-bold text-amberDark transition hover:text-amberWarm">${ICONS.reset}<span>Reset</span></button>`
                  : `<span class="text-[11px] text-mutedInk">Otomatis tersimpan</span>`
              }
            </div>
            <p class="mt-2 border-t border-lineSoft pt-2 text-[11.5px] leading-snug text-mutedInk">${escapeHtml(message)}</p>
          </div>
        </div>
      `;

      const resetBtn = document.getElementById("open-reset-modal-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const desc = document.getElementById("reset-modal-desc");
          if (desc) {
            desc.textContent = `Semua tanda centang pada "${track.title}" akan dikembalikan ke 0%. Jalur lain tidak terpengaruh.`;
          }
          openModal("reset-modal");
        });
      }
    }

    if (timelineContainer) {
      timelineContainer.innerHTML = track.phases
        .map((phase, idx) => {
          const phaseDone = phase.items.filter((i) => state.checkedItems[i.id]).length;
          const phaseTotal = phase.items.length;
          const isComplete = phaseDone === phaseTotal;
          const isLast = idx === track.phases.length - 1;

          return `
            <div class="relative flex gap-3.5 sm:gap-5">
              <!-- Timeline connector line -->
              ${!isLast ? '<div class="timeline-line" aria-hidden="true"></div>' : ""}

              <!-- Step Circle -->
              <div class="relative z-10 flex flex-col items-center shrink-0">
                <span class="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl text-sm font-extrabold shadow-sm transition ${
                  isComplete
                    ? "bg-emeraldDeep text-white ring-4 ring-emerald-100"
                    : "border-2 border-emeraldDeep/20 bg-white text-emeraldDeep"
                }">
                  ${isComplete ? '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' : escapeHtml(phase.step)}
                </span>
              </div>

              <!-- Phase Card -->
              <div class="min-w-0 flex-1 rounded-2xl border border-lineSoft bg-white p-4 sm:p-6 shadow-soft">
                <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="inline-flex items-center gap-1 rounded-full bg-amberSoft px-2.5 py-0.5 text-[11px] font-bold text-amberDark">
                        ${ICONS.calendar}
                        <span>${escapeHtml(phase.timeline)}</span>
                      </span>
                      <span class="text-[11.5px] font-semibold ${isComplete ? "text-emeraldBrand" : "text-mutedInk"}">
                        ${phaseDone}/${phaseTotal} selesai
                      </span>
                    </div>
                    <h4 class="mt-2 text-base font-extrabold text-emeraldDeep sm:text-lg">${escapeHtml(phase.title)}</h4>
                    <p class="mt-0.5 text-xs sm:text-sm text-mutedInk">${escapeHtml(phase.subtitle)}</p>
                  </div>
                </div>

                <!-- Checklist items -->
                <ul class="mt-4 space-y-2.5">
                  ${phase.items
                    .map((item) => {
                      const checked = Boolean(state.checkedItems[item.id]);
                      return `
                        <li class="roadmap-item rounded-xl border transition ${
                          checked
                            ? "roadmap-item-done border-emerald-200/80 bg-sagePale/80"
                            : "border-lineSoft bg-offwhite/60 hover:border-emerald-200 hover:bg-white"
                        }">
                          <label for="cb-${escapeHtml(item.id)}" class="flex cursor-pointer items-start gap-3 p-3 sm:p-3.5">
                            <input
                              id="cb-${escapeHtml(item.id)}"
                              type="checkbox"
                              class="roadmap-checkbox"
                              data-item-id="${escapeHtml(item.id)}"
                              ${checked ? "checked" : ""}
                            />
                            <div class="min-w-0 flex-1">
                              <span class="roadmap-item-title block text-[13.5px] sm:text-sm font-semibold leading-snug text-ink transition">
                                ${escapeHtml(item.title)}
                              </span>
                              <span class="mt-1.5 flex items-start gap-1.5 text-[12px] leading-relaxed text-mutedInk">
                                ${ICONS.tip}
                                <span>${escapeHtml(item.tip)}</span>
                              </span>
                            </div>
                          </label>
                        </li>
                      `;
                    })
                    .join("")}
                </ul>
              </div>
            </div>
          `;
        })
        .join("");

      // Bind checkboxes
      timelineContainer.querySelectorAll(".roadmap-checkbox").forEach((cb) => {
        cb.addEventListener("change", (e) => {
          const id = e.target.getAttribute("data-item-id");
          if (e.target.checked) {
            state.checkedItems[id] = true;
            showToast("Langkah selesai & tersimpan otomatis!");
          } else {
            delete state.checkedItems[id];
          }
          writeStorage(STORAGE_KEYS.CHECKLIST, state.checkedItems);
          renderRoadmap();
        });
      });
    }
  }

  function initRoadmap() {
    const tabs = Array.from(document.querySelectorAll(".roadmap-tab"));
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        state.activeTrack = tab.dataset.track;
        writeStorage(STORAGE_KEYS.ACTIVE_TRACK, state.activeTrack);
        renderRoadmap();
      });

      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = tabs[(index + dir + tabs.length) % tabs.length];
          next.focus();
          next.click();
        }
      });
    });

    const confirmResetBtn = document.getElementById("confirm-reset-btn");
    if (confirmResetBtn) {
      confirmResetBtn.addEventListener("click", () => {
        const track = ROADMAP_DATA[state.activeTrack];
        track.phases.forEach((phase) => {
          phase.items.forEach((item) => {
            delete state.checkedItems[item.id];
          });
        });
        writeStorage(STORAGE_KEYS.CHECKLIST, state.checkedItems);
        closeModal("reset-modal");
        renderRoadmap();
        showToast(`Checklist "${track.label}" telah direset.`);
      });
    }

    renderRoadmap();
  }

  // ==================== SCHOLARSHIPS ====================
  function getBadgeClasses(category) {
    switch (category) {
      case "Timur Tengah":
        return "bg-emerald-50 text-emeraldDeep border-emerald-200";
      case "Luar Negeri Umum":
        return "bg-sky-50 text-sky-800 border-sky-200";
      case "Jalur Tahfidz":
        return "bg-amberSoft text-amberDark border-amber-200";
      default:
        return "bg-sageSoft text-emeraldDeep border-emerald-200/80";
    }
  }

  function updateSavedCount() {
    const el = document.getElementById("saved-count");
    if (el) el.textContent = state.savedScholarships.length;
  }

  function toggleSaveScholarship(id) {
    const idx = state.savedScholarships.indexOf(id);
    if (idx === -1) {
      state.savedScholarships.push(id);
      showToast("Beasiswa disimpan ke daftar targetmu!");
    } else {
      state.savedScholarships.splice(idx, 1);
      showToast("Beasiswa dihapus dari daftar tersimpan.");
    }
    writeStorage(STORAGE_KEYS.SAVED_SCHOLARSHIPS, state.savedScholarships);
    updateSavedCount();
    renderScholarships();
  }

  function updateScholarshipFilterStyles() {
    document.querySelectorAll(".scholarship-filter").forEach((btn) => {
      const isActive = btn.dataset.filter === state.scholarshipFilter;
      if (isActive) {
        btn.classList.add("bg-emeraldDeep", "text-white", "shadow-sm");
        btn.classList.remove("bg-white", "text-mutedInk", "border", "border-lineSoft", "hover:border-emerald-200", "hover:text-emeraldDeep");
      } else {
        btn.classList.remove("bg-emeraldDeep", "text-white", "shadow-sm");
        btn.classList.add("bg-white", "text-mutedInk", "border", "border-lineSoft", "hover:border-emerald-200", "hover:text-emeraldDeep");
      }
    });
  }

  function openScholarshipModal(id) {
    const s = SCHOLARSHIPS_DATA.find((item) => item.id === id);
    if (!s) return;

    const isSaved = state.savedScholarships.includes(s.id);
    const body = document.getElementById("scholarship-modal-body");
    if (!body) return;

    body.innerHTML = `
      <div class="flex items-start justify-between gap-4 border-b border-lineSoft pb-4">
        <div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${s.categories
              .map(
                (cat) =>
                  `<span class="rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getBadgeClasses(cat)}">${escapeHtml(cat)}</span>`
              )
              .join("")}
            <span class="rounded-full bg-offwhite border border-lineSoft px-2.5 py-0.5 text-[11px] font-semibold text-mutedInk">${escapeHtml(s.level)}</span>
          </div>
          <h3 id="scholarship-modal-title" class="mt-2.5 text-xl sm:text-2xl font-extrabold text-emeraldDeep">${escapeHtml(s.name)}</h3>
          <p class="text-sm font-medium text-mutedInk">${escapeHtml(s.fullName)} &bull; ${escapeHtml(s.organizer)}</p>
        </div>
        <button type="button" data-close-modal="scholarship-modal" class="shrink-0 rounded-xl p-2 text-mutedInk transition hover:bg-sageSoft hover:text-emeraldDeep" aria-label="Tutup detail beasiswa">
          ${ICONS.close}
        </button>
      </div>

      <!-- Deadline & Santri Highlight -->
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-lineSoft bg-offwhite p-3.5">
          <p class="text-[11px] font-bold uppercase tracking-wide text-mutedInk">Perkiraan Jadwal</p>
          <p class="mt-1 flex items-center gap-1.5 text-sm font-bold text-emeraldDeep">${ICONS.calendar}<span>${escapeHtml(s.deadline)}</span></p>
        </div>
        <div class="rounded-2xl border border-amber-200 bg-amberSoft/65 p-3.5">
          <p class="text-[11px] font-bold uppercase tracking-wide text-amberDark">Syarat Khusus Santri</p>
          <p class="mt-1 text-xs sm:text-[13px] font-semibold leading-snug text-ink">${escapeHtml(s.santriRequirement)}</p>
        </div>
      </div>

      <!-- Benefit List -->
      <div class="mt-5">
        <h4 class="text-sm font-extrabold text-emeraldDeep">Cakupan Benefit</h4>
        <ul class="mt-2 space-y-2">
          ${s.benefitList
            .map(
              (b) => `
            <li class="flex items-start gap-2 text-sm text-ink">
              <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sageSoft text-emeraldDeep">${ICONS.check}</span>
              <span>${escapeHtml(b)}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>

      <!-- Requirements -->
      <div class="mt-5">
        <h4 class="text-sm font-extrabold text-emeraldDeep">Ringkasan Persyaratan Umum</h4>
        <ul class="mt-2 list-disc space-y-1.5 pl-5 text-sm text-mutedInk">
          ${s.generalRequirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
      </div>

      <!-- Selection Steps -->
      <div class="mt-5">
        <h4 class="text-sm font-extrabold text-emeraldDeep">Alur Seleksi</h4>
        <ol class="mt-2 space-y-2">
          ${s.selectionSteps
            .map(
              (step, idx) => `
            <li class="flex items-start gap-2.5 text-sm text-mutedInk">
              <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emeraldDeep text-[11px] font-bold text-white">${idx + 1}</span>
              <span>${escapeHtml(step)}</span>
            </li>
          `
            )
            .join("")}
        </ol>
      </div>

      <!-- Alumni Tip -->
      <div class="mt-5 rounded-2xl border border-emerald-200 bg-sagePale p-4">
        <p class="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-emeraldDeep">${ICONS.spark}<span>Tips Kakak Alumni</span></p>
        <p class="mt-1.5 text-sm leading-relaxed text-ink">${escapeHtml(s.alumniTip)}</p>
      </div>

      <!-- Actions -->
      <div class="mt-6 flex flex-col-reverse gap-2.5 border-t border-lineSoft pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          id="modal-bookmark-btn"
          class="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
            isSaved
              ? "border-amberWarm bg-amberSoft text-amberDark"
              : "border-lineSoft bg-white text-emeraldDeep hover:bg-sageSoft"
          }"
        >
          ${bookmarkIcon(isSaved)}
          <span>${isSaved ? "Sudah Disimpan" : "Simpan Target"}</span>
        </button>

        <a
          href="${escapeHtml(s.officialUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-emeraldDeep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emeraldBrand"
        >
          <span>Kunjungi ${escapeHtml(s.officialLabel)}</span>
          ${ICONS.external}
        </a>
      </div>
    `;

    const bookmarkBtn = document.getElementById("modal-bookmark-btn");
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener("click", () => {
        toggleSaveScholarship(s.id);
        openScholarshipModal(s.id);
      });
    }

    openModal("scholarship-modal");
  }

  function renderScholarships() {
    updateScholarshipFilterStyles();
    updateSavedCount();

    const grid = document.getElementById("scholarship-grid");
    const empty = document.getElementById("scholarship-empty");
    if (!grid || !empty) return;

    const query = state.scholarshipQuery.trim().toLowerCase();
    const filtered = SCHOLARSHIPS_DATA.filter((s) => {
      const matchCategory =
        state.scholarshipFilter === "Semua"
          ? true
          : state.scholarshipFilter === "Tersimpan"
            ? state.savedScholarships.includes(s.id)
            : s.categories.includes(state.scholarshipFilter);

      if (!matchCategory) return false;
      if (!query) return true;

      const haystack = `${s.name} ${s.fullName} ${s.organizer} ${s.benefit} ${s.santriRequirement} ${s.categories.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered
      .map((s) => {
        const isSaved = state.savedScholarships.includes(s.id);
        return `
          <article class="shadow-soft-hover flex h-full flex-col rounded-2xl border border-lineSoft bg-white p-5 shadow-soft">
            <!-- Top Row -->
            <div class="flex items-start justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getBadgeClasses(s.primaryTag)}">
                  ${escapeHtml(s.primaryTag)}
                </span>
                ${
                  s.categories.includes("Jalur Tahfidz") && s.primaryTag !== "Jalur Tahfidz"
                    ? `<span class="rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getBadgeClasses("Jalur Tahfidz")}">Tahfidz</span>`
                    : ""
                }
              </div>

              <button
                type="button"
                class="bookmark-card-btn rounded-lg p-1.5 transition ${
                  isSaved ? "bg-amberSoft text-amberDark" : "text-mutedInk/70 hover:bg-sageSoft hover:text-emeraldDeep"
                }"
                data-save-id="${escapeHtml(s.id)}"
                aria-label="${isSaved ? "Hapus dari tersimpan" : "Simpan beasiswa"}"
                title="${isSaved ? "Tersimpan" : "Simpan beasiswa"}"
              >
                ${bookmarkIcon(isSaved)}
              </button>
            </div>

            <!-- Title -->
            <div class="mt-3">
              <h3 class="text-lg font-extrabold leading-snug text-emeraldDeep">${escapeHtml(s.name)}</h3>
              <p class="mt-0.5 text-xs font-medium text-mutedInk">${escapeHtml(s.organizer)} &bull; ${escapeHtml(s.level)}</p>
            </div>

            <!-- Benefit -->
            <p class="mt-3.5 flex items-start gap-2 text-[13px] leading-relaxed text-ink">
              <span class="mt-0.5 text-emeraldBrand">${ICONS.gift}</span>
              <span>${escapeHtml(s.benefit)}</span>
            </p>

            <!-- Santri Specific Callout -->
            <div class="mt-3.5 rounded-xl border border-amber-200/80 bg-amberSoft/55 p-3">
              <p class="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-amberDark">
                ${ICONS.spark}
                <span>Syarat Khusus Santri</span>
              </p>
              <p class="mt-1 text-[12.5px] font-medium leading-snug text-ink">${escapeHtml(s.santriRequirement)}</p>
            </div>

            <!-- Deadline & CTA -->
            <div class="mt-auto pt-4">
              <div class="flex items-center gap-1.5 border-t border-lineSoft pt-3 text-xs font-semibold text-mutedInk">
                ${ICONS.calendar}
                <span>${escapeHtml(s.deadline)}</span>
              </div>
              <button
                type="button"
                data-detail-id="${escapeHtml(s.id)}"
                class="scholarship-detail-btn mt-3 w-full rounded-xl bg-sageSoft px-4 py-2.5 text-sm font-bold text-emeraldDeep transition hover:bg-emeraldDeep hover:text-white active:scale-[0.98]"
              >
                Lihat Detail
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".scholarship-detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openScholarshipModal(btn.dataset.detailId);
      });
    });

    grid.querySelectorAll(".bookmark-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSaveScholarship(btn.dataset.saveId);
      });
    });
  }

  function initScholarships() {
    document.querySelectorAll(".scholarship-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scholarshipFilter = btn.dataset.filter;
        renderScholarships();
      });
    });

    const searchInput = document.getElementById("scholarship-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.scholarshipQuery = e.target.value;
        renderScholarships();
      });
    }

    const resetBtn = document.getElementById("reset-scholarship-filter");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.scholarshipFilter = "Semua";
        state.scholarshipQuery = "";
        if (searchInput) searchInput.value = "";
        renderScholarships();
      });
    }

    renderScholarships();
  }

  // ==================== MENTOR ALUMNI ====================
  function buildWhatsAppUrl(mentor) {
    const topic = mentor.topics[0] || "persiapan kuliah & beasiswa";
    const text = `Assalamu'alaikum ${mentor.greeting}, perkenalkan saya [Nama], santri/alumni dari [Nama Pondok]. Saya menemukan profil ${mentor.greeting} di SantriPath dan izin bertanya seputar ${topic}. Mohon arahannya saat ${mentor.greeting} sedang luang. Terima kasih banyak sebelumnya!`;
    return `https://wa.me/${mentor.phone}?text=${encodeURIComponent(text)}`;
  }

  function updateMentorFilterStyles() {
    document.querySelectorAll(".mentor-filter").forEach((btn) => {
      const isActive = btn.dataset.mentorFilter === state.mentorFilter;
      if (isActive) {
        btn.classList.add("bg-emeraldDeep", "text-white", "shadow-sm");
        btn.classList.remove("bg-offwhite", "text-mutedInk", "border", "border-lineSoft", "hover:border-emerald-200", "hover:text-emeraldDeep");
      } else {
        btn.classList.remove("bg-emeraldDeep", "text-white", "shadow-sm");
        btn.classList.add("bg-offwhite", "text-mutedInk", "border", "border-lineSoft", "hover:border-emerald-200", "hover:text-emeraldDeep");
      }
    });
  }

  function renderMentors() {
    updateMentorFilterStyles();
    const grid = document.getElementById("mentor-grid");
    if (!grid) return;

    const filtered = MENTORS_DATA.filter((m) => {
      if (state.mentorFilter === "Semua") return true;
      if (state.mentorFilter === "Review Esai") {
        return m.topics.some((t) => t.toLowerCase().includes("esai"));
      }
      return m.track === state.mentorFilter;
    });

    grid.innerHTML = filtered
      .map((m) => {
        const waUrl = buildWhatsAppUrl(m);
        return `
          <article class="shadow-soft-hover flex h-full flex-col rounded-2xl border border-lineSoft bg-white p-5 shadow-soft">
            <!-- Profile Header -->
            <div class="flex items-center gap-3.5">
              <div class="relative shrink-0">
                <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${m.avatarTheme} text-lg font-extrabold text-white ring-4 ${m.accentRing}">
                  ${escapeHtml(m.initials)}
                </div>
                <span class="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" title="Mentor aktif"></span>
              </div>
              <div class="min-w-0">
                <h3 class="truncate text-base font-extrabold text-emeraldDeep">${escapeHtml(m.name)}</h3>
                <p class="truncate text-xs font-semibold text-amberDark">${escapeHtml(m.pondok)}</p>
                <p class="mt-0.5 flex items-center gap-1 text-[11px] text-mutedInk">
                  ${ICONS.clock}
                  <span>${escapeHtml(m.responseTime)}</span>
                </p>
              </div>
            </div>

            <!-- Campus & Scholarship -->
            <div class="mt-4 rounded-xl bg-sagePale p-3">
              <p class="flex items-start gap-2 text-[13px] font-bold leading-snug text-emeraldDeep">
                <span class="mt-0.5">${ICONS.school}</span>
                <span>${escapeHtml(m.campus)}</span>
              </p>
              <p class="mt-1 pl-6 text-xs text-mutedInk">${escapeHtml(m.major)}</p>
              <span class="mt-2 ml-6 inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-emeraldDeep shadow-sm border border-lineSoft">
                ${escapeHtml(m.scholarship)}
              </span>
            </div>

            <!-- Short Bio -->
            <p class="mt-3 text-[13px] leading-relaxed text-mutedInk">${escapeHtml(m.bio)}</p>

            <!-- Topics -->
            <div class="mt-3.5 flex flex-wrap gap-1.5">
              ${m.topics
                .map(
                  (t) =>
                    `<span class="rounded-full border border-lineSoft bg-offwhite px-2.5 py-0.5 text-[11px] font-semibold text-ink">${escapeHtml(t)}</span>`
                )
                .join("")}
            </div>

            <!-- WA CTA -->
            <div class="mt-auto pt-4">
              <a
                href="${escapeHtml(waUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex w-full items-center justify-center gap-2 rounded-xl bg-emeraldDeep px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emeraldBrand active:scale-[0.98]"
              >
                ${ICONS.whatsapp}
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initMentors() {
    document.querySelectorAll(".mentor-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mentorFilter = btn.dataset.mentorFilter;
        renderMentors();
      });
    });

    // Join as Mentor Modal triggers
    ["open-mentor-cta-btn", "footer-mentor-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          const form = document.getElementById("mentor-join-form");
          const success = document.getElementById("mentor-join-success");
          if (form) {
            form.reset();
            form.classList.remove("hidden");
          }
          if (success) success.classList.add("hidden");
          openModal("mentor-join-modal");
        });
      }
    });

    const joinForm = document.getElementById("mentor-join-form");
    if (joinForm) {
      joinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("mj-name").value.trim();
        const pondok = document.getElementById("mj-pondok").value.trim();
        const success = document.getElementById("mentor-join-success");
        const msg = document.getElementById("mentor-join-success-msg");
        if (msg) {
          msg.textContent = `Terima kasih, ${name} (${pondok}). Ini adalah tampilan demo; pada versi penuh, tim SantriPath akan menghubungimu untuk verifikasi & penjadwalan mentoring.`;
        }
        joinForm.classList.add("hidden");
        if (success) success.classList.remove("hidden");
        showToast("Pendaftaran mentor demo terkirim!");
      });
    }

    renderMentors();
  }

  // ==================== TEMPLATES & AMUNISI ====================
  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Mengunduh ${filename}`);
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Teks template berhasil disalin!"))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast("Teks template berhasil disalin!");
    } catch (_err) {
      showToast("Gagal menyalin otomatis. Silakan blok teks & salin manual.");
    }
    document.body.removeChild(textarea);
  }

  function openTemplateModal(id) {
    const tpl = TEMPLATES_DATA.find((t) => t.id === id);
    if (!tpl) return;

    const body = document.getElementById("template-modal-body");
    if (!body) return;

    body.innerHTML = `
      <div class="flex items-start justify-between gap-4 border-b border-lineSoft p-5 sm:px-6 sm:py-5">
        <div class="flex items-start gap-3">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sageSoft text-emeraldDeep">
            ${ICONS[tpl.icon] || ICONS["file-text"]}
          </span>
          <div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-full bg-amberSoft px-2.5 py-0.5 text-[10.5px] font-bold text-amberDark">${escapeHtml(tpl.tag)}</span>
              <span class="text-[11px] font-semibold text-mutedInk">${escapeHtml(tpl.format)} &bull; ${escapeHtml(tpl.pages)}</span>
            </div>
            <h3 id="template-modal-title" class="mt-1 text-lg sm:text-xl font-extrabold text-emeraldDeep">${escapeHtml(tpl.title)}</h3>
          </div>
        </div>
        <button type="button" data-close-modal="template-modal" class="shrink-0 rounded-xl p-2 text-mutedInk transition hover:bg-sageSoft hover:text-emeraldDeep" aria-label="Tutup preview template">
          ${ICONS.close}
        </button>
      </div>

      <div class="flex-1 overflow-y-auto bg-offwhite p-4 sm:p-6">
        <pre class="template-preview-content rounded-2xl border border-lineSoft bg-white p-4 sm:p-5 text-[12.5px] sm:text-[13px] text-ink shadow-sm overflow-x-auto">${escapeHtml(tpl.content)}</pre>
      </div>

      <div class="flex flex-col gap-2.5 border-t border-lineSoft bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span class="text-xs text-mutedInk">Bebas diedit sesuai pondok &amp; kampus tujuanmu.</span>
        <div class="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            id="copy-tpl-btn"
            class="inline-flex items-center justify-center gap-2 rounded-xl border border-emeraldDeep/25 bg-white px-4 py-2.5 text-sm font-bold text-emeraldDeep transition hover:bg-sageSoft"
          >
            ${ICONS.copy}
            <span>Salin Teks</span>
          </button>
          <button
            type="button"
            id="download-tpl-btn"
            class="inline-flex items-center justify-center gap-2 rounded-xl bg-amberWarm px-5 py-2.5 text-sm font-bold text-white transition hover:bg-amberDark"
          >
            ${ICONS.download}
            <span>Unduh (.txt)</span>
          </button>
        </div>
      </div>
    `;

    document.getElementById("copy-tpl-btn").addEventListener("click", () => {
      copyTextToClipboard(tpl.content);
    });

    document.getElementById("download-tpl-btn").addEventListener("click", () => {
      downloadTextFile(tpl.fileName, tpl.content);
    });

    openModal("template-modal");
  }

  function initTemplates() {
    const grid = document.getElementById("template-grid");
    if (!grid) return;

    grid.innerHTML = TEMPLATES_DATA.map((tpl) => {
      return `
        <article class="shadow-soft-hover flex flex-col sm:flex-row sm:items-start gap-4 rounded-2xl border border-lineSoft bg-white p-5 sm:p-6 shadow-soft">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sageSoft text-emeraldDeep">
            ${ICONS[tpl.icon] || ICONS["file-text"]}
          </span>

          <div class="min-w-0 flex-1 flex flex-col h-full">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-amberSoft px-2.5 py-0.5 text-[11px] font-bold text-amberDark">${escapeHtml(tpl.tag)}</span>
              <span class="text-[11.5px] font-semibold text-mutedInk">${escapeHtml(tpl.format)} &bull; ${escapeHtml(tpl.pages)}</span>
            </div>

            <h3 class="mt-2 text-lg font-extrabold leading-snug text-emeraldDeep">${escapeHtml(tpl.title)}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-mutedInk">${escapeHtml(tpl.subtitle)}</p>

            <div class="mt-4 flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                data-preview-id="${escapeHtml(tpl.id)}"
                class="template-preview-btn inline-flex items-center gap-2 rounded-xl bg-emeraldDeep px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emeraldBrand active:scale-[0.98]"
              >
                ${ICONS.eye}
                <span>Download / Lihat Template</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".template-preview-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openTemplateModal(btn.dataset.previewId);
      });
    });
  }

  // ==================== NAVIGATION & SCROLL SPY ====================
  function initNavigation() {
    const navbar = document.getElementById("main-navbar");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const hamburgerIcon = document.getElementById("hamburger-icon");
    const closeMenuIcon = document.getElementById("close-menu-icon");

    function setMobileDrawer(open) {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle("hidden", !open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (hamburgerIcon && closeMenuIcon) {
        hamburgerIcon.classList.toggle("hidden", open);
        closeMenuIcon.classList.toggle("hidden", !open);
      }
    }

    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        const isClosed = drawer.classList.contains("hidden");
        setMobileDrawer(isClosed);
      });
    }

    document.querySelectorAll(".mobile-nav-item").forEach((link) => {
      link.addEventListener("click", () => setMobileDrawer(false));
    });

    // Navbar scroll styling
    function handleScroll() {
      if (navbar) {
        navbar.classList.toggle("navbar-scrolled", window.scrollY > 12);
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Scroll spy for desktop nav + mobile bottom bar
    const sections = ["beranda", "peta-jalur", "info-beasiswa", "mentor-alumni", "template"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            document.querySelectorAll(".bottom-nav-link").forEach((link) => {
              link.classList.toggle("active", link.dataset.section === activeId);
            });
            document.querySelectorAll(".nav-link").forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${activeId}`;
              link.classList.toggle("text-emeraldDeep", isMatch);
              link.classList.toggle("bg-sageSoft", isMatch);
              link.classList.toggle("text-mutedInk", !isMatch);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener("DOMContentLoaded", () => {
    initModals();
    initNavigation();
    initRoadmap();
    initScholarships();
    initMentors();
    initTemplates();
  });
})();
