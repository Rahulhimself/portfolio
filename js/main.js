/**
 * Main Controller - Minimal Batman Theme
 * Configured for Rahul B - AI/ML Engineer & MLOps Specialist
 * GitHub: https://github.com/Rahulhimself
 * LinkedIn: https://linkedin.com/in/rahulbanasode
 * HackerRank: https://www.hackerrank.com/profile/rahulbkumar118
 * LeetCode: https://leetcode.com/u/rahulbkumar118
 */

const BRAND_SVGS = {
  github: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  hackerrank: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 1 0 12 12A12.013 12.013 0 0 0 12 0zm1.745 16.924h-1.63v-3.792h-2.23v3.792H8.255V7.076h1.63v3.708h2.23V7.076h1.63z"/></svg>`,
  leetcode: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.522 5.986 5.986 0 0 0 3.298-.679l2.76-1.606a1.442 1.442 0 0 0 .546-.69 1.42 1.42 0 0 0-.09-1.077 1.42 1.42 0 0 0-.69-.546 1.442 1.442 0 0 0-1.077.09l-2.76 1.606a3.076 3.076 0 0 1-1.704.35 3.036 3.036 0 0 1-2.473-1.815 3.08 3.08 0 0 1-.225-.66 2.82 2.82 0 0 1-.03-.787 2.88 2.88 0 0 1 .06-.27 2.766 2.766 0 0 1 .63-1.08L8.6 9.42l4.883-5.228a1.374 1.374 0 0 0-.001-1.938 1.374 1.374 0 0 0-.999-.438v-.001zM17.818 9.948a1.43 1.43 0 0 0-1.01.42 1.43 1.43 0 0 0 0 2.02l2.36 2.36-2.36 2.36a1.43 1.43 0 1 0 2.02 2.02l3.37-3.37a1.43 1.43 0 0 0 0-2.02l-3.37-3.37a1.43 1.43 0 0 0-1.01-.42z"/></svg>`,
  x: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
};

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Populate Personal Header & Hero Info
  populateHero(data);

  // 2. Start Typewriter Effect
  initTypewriter(data.personal.taglines);

  // 3. Render About Section Story & Core Pillars
  renderAbout(data.about);

  // 4. Render Verified HackerRank Credentials
  renderCredentialsAndCoding(data.hackerRankCertificates);

  // 5. Render Skills Matrix (6 domains)
  renderSkills(data.skills);

  // 6. Render Projects
  if (window.renderProjects) {
    window.renderProjects();
  }

  // 7. Render Experience Timeline
  renderExperience(data.experience);

  // 8. Render Education Timeline
  renderEducation(data.education);

  // 9. Render Industry Certifications Showcase
  renderCertifications(data.certifications);

  // 10. Mobile Menu Toggle & Navigation
  initMobileMenu();

  // 11. Copy Email, Phone, and Contact Form Handler
  initContact(data.personal);

  // Refresh icons after DOM population
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

function populateHero(data) {
  const nameEl = document.getElementById('hero-name');
  const bioEl = document.getElementById('hero-bio');
  const statusEl = document.getElementById('hero-status-text');
  const statsContainer = document.getElementById('hero-stats-container');

  if (nameEl) nameEl.textContent = data.personal.name;
  if (bioEl) bioEl.textContent = data.personal.shortBio;
  if (statusEl) statusEl.textContent = data.personal.status.text;

  if (statsContainer && data.stats) {
    statsContainer.innerHTML = data.stats.map(s => `
      <div class="p-4 rounded-2xl glass-panel text-center hover:border-amber-500/40 transition">
        <p class="text-2xl sm:text-3xl font-extrabold text-gradient-gold">${s.value}</p>
        <p class="text-xs text-slate-400 font-medium mt-1">${s.label}</p>
      </div>
    `).join('');
  }
}

function initTypewriter(taglines) {
  const typewriterEl = document.getElementById('typewriter-text');
  if (!typewriterEl || !taglines || taglines.length === 0) return;

  let lineIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function tick() {
    const currentLine = taglines[lineIdx];

    if (isDeleting) {
      typewriterEl.textContent = currentLine.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 30;
    } else {
      typewriterEl.textContent = currentLine.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIdx === currentLine.length) {
      isDeleting = true;
      typingSpeed = 2200; // Pause at end of line
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      lineIdx = (lineIdx + 1) % taglines.length;
      typingSpeed = 500; // Pause before typing next line
    }

    setTimeout(tick, typingSpeed);
  }

  tick();
}

function renderAbout(about) {
  const headingEl = document.getElementById('about-heading');
  const storyContainer = document.getElementById('about-story-container');
  const pillarsGrid = document.getElementById('about-pillars-grid');

  if (headingEl) headingEl.textContent = about.heading;

  if (storyContainer && about.story) {
    storyContainer.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Story 1: What I Know -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition flex flex-col justify-between group">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition">
                <i data-lucide="book-open" class="w-5 h-5"></i>
              </div>
              <div>
                <span class="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold block">Foundations</span>
                <h4 class="text-base font-bold text-white">What I Know</h4>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-300/90 leading-relaxed">${about.story.whatIKnow}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-[11px] font-mono text-amber-300">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span>Math • Neural Nets • Cloud & SQL</span>
          </div>
        </div>

        <!-- Story 2: What I'm Working On -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition flex flex-col justify-between group">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition">
                <i data-lucide="bot" class="w-5 h-5"></i>
              </div>
              <div>
                <span class="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold block">Current Focus</span>
                <h4 class="text-base font-bold text-white">What I'm Building</h4>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-300/90 leading-relaxed">${about.story.whatImWorkingOn}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-[11px] font-mono text-amber-300">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span>AgenticSQL • DVC/MLflow • CI/CD</span>
          </div>
        </div>

        <!-- Story 3: My Interests & Vision -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition flex flex-col justify-between group">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition">
                <i data-lucide="sparkles" class="w-5 h-5"></i>
              </div>
              <div>
                <span class="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold block">Vision & Drive</span>
                <h4 class="text-base font-bold text-white">My Interests & Passion</h4>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-300/90 leading-relaxed">${about.story.myInterests}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-[11px] font-mono text-amber-300">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span>Autonomous Agents • MLOps • Low Latency</span>
          </div>
        </div>
      </div>
    `;
  }

  if (pillarsGrid && about.corePillars) {
    pillarsGrid.innerHTML = about.corePillars.map((p, idx) => `
      <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 group transition duration-300 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-12 h-12 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
              <i data-lucide="${p.icon}" class="w-6 h-6"></i>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-950 text-amber-300 border border-slate-800">
              ${p.category}
            </span>
          </div>
          <h4 class="text-base font-bold text-white mb-2 group-hover:text-amber-300 transition">${p.title}</h4>
          <p class="text-xs sm:text-sm text-slate-300/80 leading-relaxed">${p.desc}</p>
        </div>
      </div>
    `).join('');
  }
}

function renderCredentialsAndCoding(hrCerts) {
  const container = document.getElementById('coding-profile-container');
  if (!container) return;

  container.innerHTML = `
    <div class="w-full">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
              ${BRAND_SVGS.hackerrank}
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-white">Verified HackerRank Credentials</h3>
          </div>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">Official industry certifications and assessed role benchmarks on HackerRank.</p>
        </div>

        <a href="https://www.hackerrank.com/profile/rahulbkumar118" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 border border-slate-800 hover:border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5 transition">
          <span>View All on HackerRank</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      </div>

      <!-- HackerRank Cards Grid (3 Columns Full Width) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${(hrCerts || []).map(cert => `
          <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div class="flex items-center justify-between mb-4">
                <div class="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition">
                  <i data-lucide="${cert.icon}" class="w-5 h-5"></i>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-950/70 text-emerald-300 border border-emerald-700/60 font-semibold flex items-center gap-1">
                  <i data-lucide="check-circle" class="w-3.5 h-3.5 text-emerald-400"></i> Verified
                </span>
              </div>

              <h4 class="text-base font-bold text-white group-hover:text-emerald-300 transition mb-2 leading-snug">${cert.title}</h4>
              <p class="text-xs text-slate-400 mb-4 leading-relaxed">${cert.description}</p>
              
              <div class="flex flex-wrap gap-1.5 mb-6">
                ${cert.skills.map(s => `<span class="badge-tag px-2 py-0.5 rounded text-[11px]">${s}</span>`).join('')}
              </div>
            </div>

            <div class="pt-4 border-t border-slate-800/80">
              <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition">
                <span>Verify Credential</span>
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSkills(skills) {
  const skillsGrid = document.getElementById('skills-grid');
  if (!skillsGrid || !skills) return;

  skillsGrid.innerHTML = skills.map(category => `
    <div class="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        <div class="flex items-center justify-between gap-3 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
              <i data-lucide="${category.icon}" class="w-5 h-5"></i>
            </div>
            <h3 class="text-base font-bold text-white group-hover:text-amber-300 transition">${category.category}</h3>
          </div>
          ${category.badge ? `
            <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-950 text-amber-400 border border-slate-800">
              ${category.badge}
            </span>
          ` : ''}
        </div>

        ${category.summary ? `
          <p class="text-xs text-slate-400 mb-4 leading-relaxed">${category.summary}</p>
        ` : ''}

        <div class="flex flex-wrap gap-1.5 pt-1">
          ${category.items.map(item => `
            <span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#05070a] border border-slate-800/90 text-slate-300 hover:border-amber-500/50 hover:text-amber-300 hover:bg-slate-900 transition flex items-center gap-1.5">
              ${item.highlight ? `<span class="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400/80"></span>` : ''}
              <span>${item.name}</span>
            </span>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderExperience(experience) {
  const expContainer = document.getElementById('experience-timeline');
  if (!expContainer || !experience) return;

  expContainer.innerHTML = experience.map(exp => `
    <div class="relative pl-8 pb-8 border-l border-slate-800 last:border-transparent last:pb-0">
      <div class="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-amber-500 border-4 border-[#05070a] shadow-md shadow-amber-500/50"></div>
      <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/30 transition">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <h4 class="text-lg font-bold text-white">${exp.role}</h4>
          <span class="px-3 py-1 rounded-full text-xs font-mono bg-amber-950/70 text-amber-300 border border-amber-700/60 font-semibold">${exp.period}</span>
        </div>
        <p class="text-sm font-semibold text-amber-400 mb-2">${exp.company} • <span class="text-slate-400 font-normal">${exp.location}</span></p>
        <p class="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">${exp.description}</p>
        <div class="space-y-2.5 bg-slate-950/80 p-4 rounded-xl border border-slate-800/80">
          <p class="text-xs font-mono text-amber-400 uppercase tracking-wider font-semibold">Key Responsibilities & Achievements:</p>
          <ul class="space-y-2">
            ${exp.highlights.map(h => `
              <li class="text-xs sm:text-sm text-slate-300/90 flex items-start gap-2.5 leading-relaxed">
                <span class="text-amber-400 font-bold mt-0.5">›</span>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    </div>
  `).join('');
}

function renderEducation(education) {
  const eduContainer = document.getElementById('education-timeline');
  if (!eduContainer || !education) return;

  eduContainer.innerHTML = education.map(edu => `
    <div class="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 mb-6 last:mb-0 transition group">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h4 class="text-base font-bold text-white group-hover:text-amber-300 transition">${edu.degree}</h4>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-900 text-amber-300 border border-slate-700">${edu.period}</span>
      </div>
      ${edu.specialization ? `<p class="text-xs font-mono text-amber-400 mb-1.5 font-semibold">${edu.specialization}</p>` : ''}
      <p class="text-xs sm:text-sm font-semibold text-slate-300 mb-2">${edu.institution} • <span class="text-slate-400 font-normal">${edu.location}</span></p>
      <p class="text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3">${edu.notes}</p>
    </div>
  `).join('');
}

function renderCertifications(certifications) {
  const certGrid = document.getElementById('certifications-grid');
  if (!certGrid || !certifications) return;

  certGrid.innerHTML = certifications.map(cert => `
    <div class="glass-panel rounded-2xl p-6 border border-slate-800/80 hover:border-amber-500/40 flex flex-col justify-between group transition">
      <div>
        <div class="flex items-center justify-between gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition">
            <i data-lucide="${cert.icon}" class="w-5 h-5"></i>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-900 text-amber-300 border border-slate-700 flex items-center gap-1 font-semibold">
            <i data-lucide="check-circle" class="w-3 h-3 text-amber-400"></i> Verified
          </span>
        </div>

        <h3 class="text-base font-bold text-white group-hover:text-amber-300 transition mb-1 leading-snug">
          ${cert.title}
        </h3>
        <p class="text-xs font-semibold text-amber-400 mb-3">${cert.issuer}</p>
        
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${cert.skills.map(s => `<span class="badge-tag px-2 py-0.5 rounded text-[11px]">${s}</span>`).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
        <span class="text-[11px] text-slate-400 font-mono">Industry Credential</span>
        <a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition">
          <span>Verify Credential</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </div>
  `).join('');
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

function initContact(personal) {
  const copyBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(personal.email).then(() => {
        showToast('Email copied to clipboard: ' + personal.email, 'success');
      }).catch(() => {
        showToast('Direct email: ' + personal.email, 'info');
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('contact-name').value.trim();
      const emailInput = document.getElementById('contact-email').value.trim();
      const messageInput = document.getElementById('contact-message').value.trim();

      if (!nameInput || !emailInput || !messageInput) {
        showToast('Please fill in all fields.', 'info');
        return;
      }

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '<span>Send Message to Rahul</span>';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span class="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
          <span>Sending Message...</span>
        `;
      }

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: '6cf8bd37-5d1f-41ba-9771-b2ec3032dcc1',
            name: nameInput,
            email: emailInput,
            message: messageInput,
            subject: `Portfolio Inquiry from ${nameInput}`,
            from_name: `${nameInput} via Portfolio`
          })
        });

        const result = await response.json();

        if (response.ok && result.success) {
          showToast(`Thank you, ${nameInput}! Your message has been sent to Rahul.`, 'success');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        showToast('Direct transmission failed. Opening email client...', 'info');
        // Fallback to mailto
        const mailtoUrl = `mailto:${personal.email}?subject=Collaboration%20Inquiry%20from%20${encodeURIComponent(nameInput)}&body=${encodeURIComponent(messageInput)}%0A%0AFrom:%20${encodeURIComponent(emailInput)}`;
        window.location.href = mailtoUrl;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
          if (window.lucide) window.lucide.createIcons();
        }
      }
    });
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast glass-panel px-4 py-3 rounded-xl border flex items-center gap-3 text-sm shadow-xl ${
    type === 'success' ? 'border-amber-500/50 text-amber-200 bg-[#070a10]/95' : 'border-slate-700 text-slate-200 bg-[#070a10]/95'
  }`;

  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-4 h-4 text-amber-400 flex-shrink-0"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
