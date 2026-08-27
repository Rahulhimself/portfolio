/**
 * Project Category Filter & Search Logic - Batman Theme
 */

(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const searchInput = document.getElementById('project-search-input');
  const projectsGrid = document.getElementById('projects-grid');

  let activeCategory = 'all';
  let searchTerm = '';

  window.renderProjects = function() {
    if (!projectsGrid || !window.PORTFOLIO_DATA) return;
    const allProjects = window.PORTFOLIO_DATA.projects;

    const filtered = allProjects.filter(p => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = !searchTerm || 
        p.title.toLowerCase().includes(searchTerm) ||
        p.subtitle.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.tags.some(t => t.toLowerCase().includes(searchTerm));
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-900/80 border border-slate-800 flex items-center justify-center text-amber-500/60">
            <i data-lucide="search-x" class="w-8 h-8"></i>
          </div>
          <h3 class="text-lg font-semibold text-slate-300">No matching projects found</h3>
          <p class="text-sm text-slate-500 mt-1">Try refining your search keyword or selecting another category.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="glass-panel rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300 border border-slate-800/80 hover:border-amber-500/40">
        <!-- Thumbnail Header -->
        <div class="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
          <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/40 to-transparent"></div>
          
          <div class="absolute top-3 left-3 flex gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/80 backdrop-blur-md text-amber-300 border border-amber-500/30">
              ${p.categoryName}
            </span>
            ${p.featured ? `
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                <i data-lucide="star" class="w-3 h-3 text-amber-400"></i> Featured
              </span>
            ` : ''}
          </div>
        </div>

        <!-- Body -->
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-white group-hover:text-amber-300 transition line-clamp-1">${p.title}</h3>
            <p class="text-xs text-amber-400/90 font-medium mb-3 mt-0.5">${p.subtitle}</p>
            <p class="text-xs sm:text-sm text-slate-300/90 line-clamp-3 mb-4 leading-relaxed">${p.description}</p>
            
            <!-- Quick Metrics Grid -->
            <div class="grid grid-cols-3 gap-2 py-3 px-3.5 mb-4 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
              ${p.metrics.map(m => `
                <div>
                  <div class="text-xs sm:text-sm font-bold text-amber-300">${m.value}</div>
                  <div class="text-[10px] text-slate-400 truncate">${m.label}</div>
                </div>
              `).join('')}
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${p.tags.slice(0, 5).map(t => `
                <span class="badge-tag px-2 py-0.5 rounded text-[11px]">${t}</span>
              `).join('')}
              ${p.tags.length > 5 ? `<span class="badge-tag px-2 py-0.5 rounded text-[11px]">+${p.tags.length - 5}</span>` : ''}
            </div>
          </div>

          <!-- Bottom Actions -->
          <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <button onclick="window.openProjectModal('${p.id}')" class="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition">
              <span>View Architecture</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>

            <div class="flex items-center gap-2">
              ${p.githubUrl ? `
                <a href="${p.githubUrl}" target="_blank" title="GitHub Repository" class="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 transition flex items-center gap-1 text-xs">
                  <i data-lucide="github" class="w-4 h-4"></i>
                  <span>Code</span>
                </a>
              ` : ''}
              ${p.liveDemoUrl ? `
                <a href="${p.liveDemoUrl}" target="_blank" title="Live Demo" class="p-2 rounded-lg bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 transition flex items-center gap-1 text-xs">
                  <i data-lucide="external-link" class="w-4 h-4"></i>
                  <span>Demo</span>
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `).join('');

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Bind category filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-amber-500', 'text-black', 'font-bold', 'shadow-md', 'shadow-amber-500/20');
        b.classList.add('bg-slate-900/80', 'text-slate-300', 'hover:bg-slate-800', 'border', 'border-slate-800');
      });

      btn.classList.remove('bg-slate-900/80', 'text-slate-300', 'hover:bg-slate-800', 'border', 'border-slate-800');
      btn.classList.add('bg-amber-500', 'text-black', 'font-bold', 'shadow-md', 'shadow-amber-500/20');

      activeCategory = btn.getAttribute('data-category');
      window.renderProjects();
    });
  });

  // Bind search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase().trim();
      window.renderProjects();
    });
  }
})();
