/**
 * Project Detail Modal Component - Minimal Batman Theme
 */

(function initProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBody = document.getElementById('modal-content-body');

  if (!modalOverlay) return;

  // Global trigger function to open modal for a specific project ID
  window.openProjectModal = function(projectId) {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const project = data.projects.find(p => p.id === projectId);
    if (!project) return;

    modalBody.innerHTML = `
      <div class="relative mb-6 rounded-2xl overflow-hidden border border-slate-800 max-h-72">
        <img src="${project.image}" alt="${project.title}" class="w-full h-64 object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/50 to-transparent"></div>
        <div class="absolute bottom-4 left-6 right-6">
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            ${project.categoryName}
          </span>
          <h2 class="text-2xl font-bold text-white mt-2">${project.title}</h2>
          <p class="text-sm text-slate-300">${project.subtitle}</p>
        </div>
      </div>

      <!-- Description & Core Concepts -->
      <div class="mb-6">
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Overview</h4>
        <p class="text-slate-300 leading-relaxed text-sm mb-3">${project.description}</p>
        ${project.details ? `
          <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs text-slate-300/90 leading-relaxed">
            <span class="text-amber-400 font-bold">Key Focus & Findings:</span> ${project.details}
          </div>
        ` : ''}
      </div>

      <!-- Architecture Breakdown -->
      <div class="mb-6 bg-[#05070a] rounded-xl p-5 border border-slate-800">
        <h4 class="text-xs uppercase tracking-wider text-amber-400 font-bold mb-3 flex items-center gap-2">
          <i data-lucide="cpu" class="w-4 h-4"></i> System Architecture & Pipeline Breakdown
        </h4>
        <ul class="space-y-2.5">
          ${project.architecture.map((arch, idx) => `
            <li class="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <span class="flex-shrink-0 w-5 h-5 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">${idx + 1}</span>
              <span>${arch}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <!-- Impact Metrics -->
      <div class="mb-6">
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Key Performance Benchmarks & Highlights</h4>
        <div class="grid grid-cols-3 gap-3">
          ${project.metrics.map(m => `
            <div class="bg-[#05070a] rounded-xl p-3.5 border border-slate-800 text-center">
              <p class="text-base sm:text-xl font-bold text-gradient-gold">${m.value}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${m.label}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Tech Stack Tags -->
      <div class="mb-6">
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Technologies Used</h4>
        <div class="flex flex-wrap gap-2">
          ${project.tags.map(t => `<span class="badge-tag px-2.5 py-1 rounded-md text-xs">${t}</span>`).join('')}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
        ${project.liveDemoUrl ? `
          <a href="${project.liveDemoUrl}" target="_blank" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 transition shadow-lg shadow-amber-500/25">
            <i data-lucide="external-link" class="w-4 h-4"></i> Open Live Streamlit App
          </a>
        ` : ''}
        ${project.githubUrl ? `
          <a href="${project.githubUrl}" target="_blank" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs sm:text-sm border border-slate-800 flex items-center gap-2 transition">
            <i data-lucide="github" class="w-4 h-4 text-amber-400"></i> View GitHub Repository
          </a>
        ` : ''}
      </div>
    `;

    // Refresh icons inside modal
    if (window.lucide) {
      window.lucide.createIcons();
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
})();
