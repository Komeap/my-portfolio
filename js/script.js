import { education, experiences, profile, projectCategories, projects, skills } from './data.js';

const translations = {
    fr: {
        metaTitle: "Julien Toulzac — Portfolio d'ingénieur informatique",
        metaDescription: "Portfolio technique de Julien Toulzac, élève-ingénieur informatique à Polytech Tours : IA, systèmes embarqués, cybersécurité et développement logiciel.",
        homeAria: "Retour à l'accueil",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
        navProjects: "Projets",
        navBackground: "Parcours",
        navContact: "Contact",
        navCv: "CV (PDF)",
        introMeta: "Polytech Tours · 4e année Informatique · Tours, France",
        introTitle: "Ingénierie logicielle, IA, systèmes embarqués & cybersécurité.",
        introBio: "Je suis Julien Toulzac, élève-ingénieur en informatique curieux et autonome. Ce carnet rassemble mes réalisations techniques — applications déployées, émulation bas niveau, robotique, optimisation et rétro-ingénierie — en complément de mon CV.",
        downloadCv: "Télécharger mon CV",
        factGoalLabel: "Objectif",
        factGoalValue: "Stage en développement IA, logiciel ou cybersécurité",
        factFocusLabel: "Domaines",
        factFocusValue: "IA & optimisation, bas niveau / embarqué, sécurité, apps",
        factSchoolLabel: "Formation",
        factSchoolValue: "Polytech Tours · Département Informatique (Bac +4)",
        factLocationLabel: "Localisation",
        factMobility: "Mobilité",
        projectsEyebrow: "Études de cas & code",
        projectsTitle: "Projets",
        filterLabel: "Filtrer les projets par domaine",
        featuredHeading: "Projets phares",
        clickHint: "Cliquer sur un projet pour voir les captures, l'architecture et le code",
        selectedHeading: "Autres réalisations",
        archiveHeading: "Projets académiques & archives",
        archiveHint: "Projets de cours consultables en détail",
        caseStudyCta: "Voir les détails →",
        detailsShort: "Détails →",
        viewGithub: "GitHub ↗",
        privateRepo: "Dépôt privé",
        localProject: "Projet local / école",
        projectCountSingular: "1 projet",
        projectCountPlural: "{n} projets",
        highlightsTitle: "Points clés techniques",
        codeTitle: "Extrait technique",
        stackTitle: "Technologies & outils",
        copyCode: "Copier",
        copied: "Copié ✓",
        zoomHint: "Cliquer sur l'image pour agrandir",
        backgroundEyebrow: "Repères",
        backgroundTitle: "Parcours & compétences",
        experienceTitle: "Expériences",
        showOlderExperiences: "Afficher les expériences antérieures",
        hideOlderExperiences: "Masquer les expériences antérieures",
        educationTitle: "Formation",
        skillsTitle: "Compétences & langues",
        contactEyebrow: "Contact",
        contactTitle: "Échanger sur un stage ou un projet",
        contactText: "Disponible pour échanger autour d'opportunités en développement IA, logiciel, systèmes embarqués ou cybersécurité.",
        emailLabel: "E-mail",
        cvLabel: "Document",
        githubLabel: "Code source",
        linkedinLabel: "Réseau professionnel",
        copyEmail: "Copier",
        backToTop: "Haut de page ↑",
        close: "Fermer"
    },
    en: {
        metaTitle: "Julien Toulzac — Software Engineering Portfolio",
        metaDescription: "Technical portfolio of Julien Toulzac, Computer Science engineering student at Polytech Tours: AI, embedded systems, cybersecurity and software engineering.",
        homeAria: "Back to top",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        navProjects: "Projects",
        navBackground: "Background",
        navContact: "Contact",
        navCv: "CV (PDF)",
        introMeta: "Polytech Tours · 4th Year Computer Science · Tours, France",
        introTitle: "Software engineering, AI, embedded systems & cybersecurity.",
        introBio: "I am Julien Toulzac, a curious and independent computer science engineering student. This technical notebook showcases my hands-on work — production apps, low-level emulation, robotics, optimization and reverse engineering — alongside my CV.",
        downloadCv: "Download CV (PDF)",
        factGoalLabel: "Goal",
        factGoalValue: "Internship in AI, software engineering or cybersecurity",
        factFocusLabel: "Focus",
        factFocusValue: "AI & optimization, low-level / embedded, security, apps",
        factSchoolLabel: "Education",
        factSchoolValue: "Polytech Tours · Computer Science Dept. (MSc level)",
        factLocationLabel: "Location",
        factMobility: "Open to relocation",
        projectsEyebrow: "Case studies & code",
        projectsTitle: "Projects",
        filterLabel: "Filter projects by domain",
        featuredHeading: "Featured projects",
        clickHint: "Click any project to inspect screenshots, architecture and code",
        selectedHeading: "Selected work",
        archiveHeading: "Academic projects & archives",
        archiveHint: "Coursework projects with full details on click",
        caseStudyCta: "View details →",
        detailsShort: "Details →",
        viewGithub: "GitHub ↗",
        privateRepo: "Private repo",
        localProject: "Local / school project",
        projectCountSingular: "1 project",
        projectCountPlural: "{n} projects",
        highlightsTitle: "Key engineering highlights",
        codeTitle: "Technical excerpt",
        stackTitle: "Tech stack & tools",
        copyCode: "Copy",
        copied: "Copied ✓",
        zoomHint: "Click image to zoom",
        backgroundEyebrow: "Overview",
        backgroundTitle: "Background & skills",
        experienceTitle: "Experience",
        showOlderExperiences: "Show earlier experiences",
        hideOlderExperiences: "Hide earlier experiences",
        educationTitle: "Education",
        skillsTitle: "Skills & languages",
        contactEyebrow: "Contact",
        contactTitle: "Let's discuss an internship or project",
        contactText: "Available to discuss opportunities in AI development, software engineering, embedded systems or cybersecurity.",
        emailLabel: "Email",
        cvLabel: "Document",
        githubLabel: "Source code",
        linkedinLabel: "Professional network",
        copyEmail: "Copy",
        backToTop: "Back to top ↑",
        close: "Close"
    }
};

let currentLanguage = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'fr';
let activeCategory = 'all';
let activeModalProject = null;
let activeGalleryIndex = 0;
let lastTriggerElement = null;

const t = key => translations[currentLanguage][key] || translations.fr[key] || key;
const loc = (item, field) => (currentLanguage === 'en' && item[`${field}_en`] ? item[`${field}_en`] : item[field]);

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatRichText(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function repoBadgeHtml(project, interactive = true) {
    if (project.github) {
        if (interactive) {
            return `<a class="repo-link" href="${project.github}" target="_blank" rel="noreferrer">${t('viewGithub')}</a>`;
        }
        return `<span class="repo-badge">${t('viewGithub')}</span>`;
    }
    if (project.repoVisibility === 'private') {
        return `<span class="repo-badge">${t('privateRepo')}</span>`;
    }
    return `<span class="repo-badge">${t('localProject')}</span>`;
}

function applyStaticTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(el => {
        el.setAttribute('content', t(el.dataset.i18nContent));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
    });

    const toggle = document.querySelector('[data-language-toggle]');
    if (toggle) {
        toggle.setAttribute('aria-label', currentLanguage === 'fr' ? 'Switch to English' : 'Passer en français');
        toggle.querySelectorAll('[data-lang-option]').forEach(span => {
            span.classList.toggle('is-active', span.dataset.langOption === currentLanguage);
        });
    }

    const navCv = document.getElementById('nav-cv-link');
    if (navCv) navCv.href = profile.cv;
}

function renderIntroActions() {
    const container = document.getElementById('intro-actions');
    if (!container) return;
    container.innerHTML = `
        <a class="btn btn--primary" href="${profile.cv}" target="_blank" rel="noreferrer">${t('downloadCv')} ↗</a>
        <a class="btn btn--secondary" href="${profile.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a class="btn btn--secondary" href="${profile.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a class="btn btn--secondary" href="mailto:${profile.email}">${profile.email}</a>
    `;
}

function renderFilters() {
    const bar = document.getElementById('project-filters');
    if (!bar) return;
    bar.innerHTML = projectCategories.map(cat => `
        <button class="filter-btn${cat.id === activeCategory ? ' is-active' : ''}" type="button" data-category="${cat.id}" aria-pressed="${cat.id === activeCategory}">
            ${loc(cat, 'label')}
        </button>
    `).join('');

    bar.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.dataset.category;
            renderFilters();
            renderProjects();
        });
    });
}

function renderProjectCard(project, isLead = false) {
    const title = escapeHtml(loc(project, 'title'));
    const summary = escapeHtml(loc(project, 'summary'));
    const context = escapeHtml(loc(project, 'context'));
    const status = escapeHtml(loc(project, 'status'));
    const mediaClass = project.imgFit === 'contain' ? 'project-card__media project-card__media--contain' : 'project-card__media';
    const tagsHtml = project.tags.slice(0, isLead ? 6 : 4).map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('');

    let leadBulletsHtml = '';
    if (isLead) {
        const highlights = loc(project, 'highlights') || [];
        leadBulletsHtml = `<ul class="project-card__bullets">${highlights.slice(0, 3).map(h => `<li>${formatRichText(h)}</li>`).join('')}</ul>`;
    }

    return `
        <article class="project-card${isLead ? ' project-card--lead' : ''}" tabindex="0" role="button" aria-haspopup="dialog" data-project-id="${project.id}">
            <div class="${mediaClass}">
                <img src="${project.img_link}" alt="${title}" loading="lazy">
                <span class="project-card__badge">${status}</span>
            </div>
            <div class="project-card__body">
                <div class="project-card__meta">
                    <span>${context}</span>
                    <span>${escapeHtml(project.year)}</span>
                </div>
                <h3 class="project-card__title">${title}</h3>
                <p class="project-card__summary">${summary}</p>
                ${leadBulletsHtml}
                <div class="tags">${tagsHtml}</div>
                <div class="project-card__footer">
                    <span class="project-card__cta">${t('caseStudyCta')}</span>
                    ${repoBadgeHtml(project, true)}
                </div>
            </div>
        </article>
    `;
}

function renderArchiveRow(project) {
    const title = escapeHtml(loc(project, 'title'));
    const summary = escapeHtml(loc(project, 'summary'));
    const tagsHtml = project.tags.slice(0, 3).map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('');

    return `
        <button class="archive-row" type="button" data-project-id="${project.id}" aria-haspopup="dialog">
            <span class="archive-row__year">${escapeHtml(project.year)}</span>
            <span class="archive-row__main">
                <strong>${title}</strong>
                <span>${summary}</span>
            </span>
            <span class="archive-row__tags">${tagsHtml}</span>
            <span class="archive-row__arrow">${t('detailsShort')}</span>
        </button>
    `;
}

function renderProjects() {
    const filtered = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    const countEl = document.getElementById('projects-count');
    if (countEl) {
        countEl.textContent = filtered.length === 1
            ? t('projectCountSingular')
            : t('projectCountPlural').replace('{n}', String(filtered.length));
    }

    const featured = filtered.filter(p => p.tier === 'featured');
    const selected = filtered.filter(p => p.tier === 'selected');
    const archive = filtered.filter(p => p.tier === 'archive');

    const featuredBlock = document.getElementById('featured-block');
    const featuredContainer = document.getElementById('featured-projects');
    if (featuredBlock && featuredContainer) {
        featuredBlock.hidden = featured.length === 0;
        featuredContainer.innerHTML = featured
            .map((project, idx) => renderProjectCard(project, idx === 0 && featured.length !== 2))
            .join('');
    }

    const selectedBlock = document.getElementById('selected-block');
    const selectedContainer = document.getElementById('selected-projects');
    if (selectedBlock && selectedContainer) {
        selectedBlock.hidden = selected.length === 0;
        selectedContainer.innerHTML = selected.map(p => renderProjectCard(p, false)).join('');
    }

    const archiveBlock = document.getElementById('archive-block');
    const archiveContainer = document.getElementById('archive-projects');
    if (archiveBlock && archiveContainer) {
        archiveBlock.hidden = archive.length === 0;
        archiveContainer.innerHTML = archive.map(renderArchiveRow).join('');
    }

    // Bind project click & keyboard handlers
    document.querySelectorAll('[data-project-id]').forEach(el => {
        el.addEventListener('click', event => {
            if (event.target.closest('a')) return;
            openProjectModal(el.dataset.projectId, el);
        });
        el.addEventListener('keydown', event => {
            if (el.tagName !== 'BUTTON' && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                openProjectModal(el.dataset.projectId, el);
            }
        });
    });
}

function renderExperiences() {
    const container = document.getElementById('experience-container');
    const toggleBtn = document.getElementById('experience-toggle');
    if (!container) return;

    const visibleCount = 4;
    container.innerHTML = experiences.map((exp, idx) => `
        <article class="exp-item${idx >= visibleCount ? ' exp-item--older' : ''}">
            <div class="exp-item__header">
                <h4 class="exp-item__role">${escapeHtml(loc(exp, 'experience_name'))}</h4>
                <span class="exp-item__date">${escapeHtml(loc(exp, 'date'))}</span>
            </div>
            <p class="exp-item__company">${escapeHtml(loc(exp, 'company'))}</p>
            <p class="exp-item__desc">${escapeHtml(loc(exp, 'description'))}</p>
            <div class="tags">
                ${exp.learned_comp.map(item => `<span class="tag">${escapeHtml(item)}</span>`).join('')}
            </div>
        </article>
    `).join('');

    if (toggleBtn) {
        const hasOlder = experiences.length > visibleCount;
        toggleBtn.hidden = !hasOlder;
        const isExpanded = container.classList.contains('is-expanded');
        toggleBtn.setAttribute('aria-expanded', String(isExpanded));
        const label = toggleBtn.querySelector('[data-i18n]');
        if (label) {
            label.textContent = t(isExpanded ? 'hideOlderExperiences' : 'showOlderExperiences');
        }
    }
}

function renderEducation() {
    const container = document.getElementById('education-container');
    if (!container) return;
    container.innerHTML = education.map(item => `
        <article class="edu-item">
            <span class="edu-item__date">${escapeHtml(loc(item, 'date'))}</span>
            <h4 class="edu-item__title">${escapeHtml(loc(item, 'diploma'))}</h4>
            <p class="edu-item__school">${escapeHtml(loc(item, 'school'))}</p>
            <p class="edu-item__desc">${escapeHtml(loc(item, 'description'))}</p>
        </article>
    `).join('');
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;
    container.innerHTML = skills.map(group => `
        <div class="skill-group">
            <h4 class="skill-group__title">${escapeHtml(loc(group, 'category'))}</h4>
            <div class="tags">
                ${group.items.map(item => `<span class="tag">${escapeHtml(item)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderContact() {
    const container = document.getElementById('contact-container');
    if (!container) return;

    container.innerHTML = `
        <div class="contact-tile contact-tile--wide">
            <a href="mailto:${profile.email}">
                <span class="contact-tile__label">${t('emailLabel')}</span>
                <strong class="contact-tile__value">${profile.email}</strong>
            </a>
            <button class="copy-btn" type="button" id="copy-email-btn">${t('copyEmail')}</button>
        </div>
        <a class="contact-tile" href="${profile.cv}" target="_blank" rel="noreferrer">
            <span class="contact-tile__label">${t('cvLabel')}</span>
            <strong class="contact-tile__value">${t('downloadCv')} ↗</strong>
        </a>
        <a class="contact-tile" href="${profile.github}" target="_blank" rel="noreferrer">
            <span class="contact-tile__label">${t('githubLabel')}</span>
            <strong class="contact-tile__value">GitHub · @Komeap ↗</strong>
        </a>
        <a class="contact-tile contact-tile--wide" href="${profile.linkedin}" target="_blank" rel="noreferrer">
            <div>
                <span class="contact-tile__label">${t('linkedinLabel')}</span>
                <strong class="contact-tile__value">LinkedIn · Julien Toulzac ↗</strong>
            </div>
        </a>
    `;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(profile.email);
                copyBtn.textContent = t('copied');
                setTimeout(() => { copyBtn.textContent = t('copyEmail'); }, 1800);
            } catch {
                window.location.href = `mailto:${profile.email}`;
            }
        });
    }
}

/* ==========================================================================
   Modal & Lightbox Logic
   ========================================================================== */
const modal = document.getElementById('project-modal');
const modalMeta = document.getElementById('modal-meta');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

function getGalleryItems(project) {
    if (project.gallery?.length) return project.gallery;
    if (project.img_link) return [{ src: project.img_link, caption: loc(project, 'title'), caption_en: loc(project, 'title') }];
    return [];
}

function renderModalContent(project) {
    const title = escapeHtml(loc(project, 'title'));
    const context = escapeHtml(loc(project, 'context'));
    const status = escapeHtml(loc(project, 'status'));
    const description = formatRichText(loc(project, 'description'));
    const highlights = loc(project, 'highlights') || [];
    const gallery = getGalleryItems(project);
    const activeItem = gallery[activeGalleryIndex] || gallery[0];

    modalMeta.innerHTML = `
        <span>${context}</span>
        <span>·</span>
        <span>${escapeHtml(project.year)}</span>
        <span class="modal__status">${status}</span>
    `;

    const actionLink = project.github
        ? `<a class="btn btn--primary" href="${project.github}" target="_blank" rel="noreferrer">${t('viewGithub')}</a>`
        : `<span class="repo-badge">${project.repoVisibility === 'private' ? t('privateRepo') : t('localProject')}</span>`;

    const thumbsHtml = gallery.length > 1
        ? `<div class="gallery__thumbs" role="tablist">
            ${gallery.map((item, i) => `
                <button class="gallery__thumb${i === activeGalleryIndex ? ' is-active' : ''}" type="button" data-gallery-idx="${i}" aria-label="${escapeHtml(loc(item, 'caption') || title)}">
                    <img src="${item.src}" alt="" loading="lazy">
                </button>
            `).join('')}
        </div>`
        : '';

    const galleryHtml = activeItem
        ? `<div class="gallery">
            <div class="gallery__stage">
                <button class="gallery__main-btn" type="button" id="gallery-zoom-btn" aria-label="${t('zoomHint')}">
                    <img class="gallery__main-img" id="gallery-main-img" src="${activeItem.src}" alt="${escapeHtml(loc(activeItem, 'caption') || title)}">
                </button>
                <div class="gallery__bar">
                    <span id="gallery-main-caption">${escapeHtml(loc(activeItem, 'caption') || title)}</span>
                    <span class="gallery__zoom-hint">${t('zoomHint')}</span>
                </div>
            </div>
            ${thumbsHtml}
        </div>`
        : '';

    const codeHtml = project.codeSnippet
        ? `<h4 class="modal__section-title">${t('codeTitle')}</h4>
        <div class="code-block">
            <div class="code-block__head">
                <span>${escapeHtml(project.codeSnippet.filename)}</span>
                <button class="copy-btn" type="button" id="copy-code-btn">${t('copyCode')}</button>
            </div>
            <pre><code>${escapeHtml(project.codeSnippet.code)}</code></pre>
        </div>`
        : '';

    modalBody.innerHTML = `
        <div class="modal__header">
            <h3 class="modal__title" id="modal-title">${title}</h3>
            <div class="modal__links">${actionLink}</div>
        </div>
        ${galleryHtml}
        <p class="modal__description">${description}</p>
        ${highlights.length ? `
            <h4 class="modal__section-title">${t('highlightsTitle')}</h4>
            <ul class="modal__highlights">${highlights.map(h => `<li>${formatRichText(h)}</li>`).join('')}</ul>
        ` : ''}
        ${codeHtml}
        <h4 class="modal__section-title">${t('stackTitle')}</h4>
        <div class="tags">${project.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}</div>
    `;

    modalBody.querySelectorAll('[data-gallery-idx]').forEach(thumb => {
        thumb.addEventListener('click', () => {
            activeGalleryIndex = Number(thumb.dataset.galleryIdx);
            updateModalGalleryImage(project);
        });
    });

    const zoomBtn = document.getElementById('gallery-zoom-btn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', () => openLightbox(project, activeGalleryIndex));
    }

    const copyCodeBtn = document.getElementById('copy-code-btn');
    if (copyCodeBtn && project.codeSnippet) {
        copyCodeBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(project.codeSnippet.code);
                copyCodeBtn.textContent = t('copied');
                setTimeout(() => { copyCodeBtn.textContent = t('copyCode'); }, 1800);
            } catch { /* ignore */ }
        });
    }
}

function updateModalGalleryImage(project) {
    const gallery = getGalleryItems(project);
    const item = gallery[activeGalleryIndex];
    if (!item) return;

    const mainImg = document.getElementById('gallery-main-img');
    const mainCaption = document.getElementById('gallery-main-caption');
    if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = loc(item, 'caption') || loc(project, 'title');
    }
    if (mainCaption) {
        mainCaption.textContent = loc(item, 'caption') || loc(project, 'title');
    }
    modalBody.querySelectorAll('[data-gallery-idx]').forEach(thumb => {
        thumb.classList.toggle('is-active', Number(thumb.dataset.galleryIdx) === activeGalleryIndex);
    });
}

function openProjectModal(projectId, triggerEl) {
    const project = projects.find(p => p.id === projectId);
    if (!project || !modal) return;

    activeModalProject = project;
    activeGalleryIndex = 0;
    lastTriggerElement = triggerEl || document.activeElement;

    renderModalContent(project);
    modal.showModal();
    modalBody.scrollTop = 0;
    modalClose.focus({ preventScroll: true });
}

function openLightbox(project, index) {
    const gallery = getGalleryItems(project);
    if (!gallery.length || !lightbox) return;

    activeGalleryIndex = index;
    const item = gallery[activeGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = loc(item, 'caption') || loc(project, 'title');
    lightboxCaption.textContent = loc(item, 'caption') || loc(project, 'title');

    const multi = gallery.length > 1;
    lightboxPrev.hidden = !multi;
    lightboxNext.hidden = !multi;
    if (!lightbox.open) {
        lightbox.showModal();
    }
    lightboxClose.focus({ preventScroll: true });
}

function stepLightbox(delta) {
    if (!activeModalProject || !lightbox.open) return;
    const gallery = getGalleryItems(activeModalProject);
    if (gallery.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + gallery.length) % gallery.length;
    openLightbox(activeModalProject, activeGalleryIndex);
    updateModalGalleryImage(activeModalProject);
}

function closeLightbox() {
    if (!lightbox || !lightbox.open) return;
    lightbox.close();
}

if (modal && modalClose) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
    });
    modal.addEventListener('close', () => {
        closeLightbox();
        if (lastTriggerElement?.focus) {
            lastTriggerElement.focus({ preventScroll: true });
        }
    });
}

if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    lightboxNext.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) closeLightbox();
    });
}

document.addEventListener('keydown', event => {
    if (lightbox?.open) {
        if (event.key === 'ArrowRight') {
            stepLightbox(1);
        } else if (event.key === 'ArrowLeft') {
            stepLightbox(-1);
        }
    }
});

/* ==========================================================================
   Navigation, Language Toggle & Scroll Spy
   ========================================================================== */
const topbar = document.getElementById('topbar');
const navToggle = document.querySelector('.nav-toggle');

function closeMobileNav() {
    if (!topbar || !navToggle) return;
    topbar.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', t('openMenu'));
}

if (topbar && navToggle) {
    navToggle.addEventListener('click', () => {
        const isOpen = topbar.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? t('closeMenu') : t('openMenu'));
    });

    topbar.querySelectorAll('.nav__link, .nav__cv').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('click', event => {
        if (!topbar.contains(event.target)) closeMobileNav();
    });
}

const expToggle = document.getElementById('experience-toggle');
if (expToggle) {
    expToggle.addEventListener('click', () => {
        const list = document.getElementById('experience-container');
        if (!list) return;
        const expanded = list.classList.toggle('is-expanded');
        expToggle.setAttribute('aria-expanded', String(expanded));
        const label = expToggle.querySelector('[data-i18n]');
        if (label) label.textContent = t(expanded ? 'hideOlderExperiences' : 'showOlderExperiences');
    });
}

function renderAll() {
    applyStaticTranslations();
    renderIntroActions();
    renderFilters();
    renderProjects();
    renderExperiences();
    renderEducation();
    renderSkills();
    renderContact();
    if (modal?.open && activeModalProject) {
        renderModalContent(activeModalProject);
    }
}

document.querySelector('[data-language-toggle]')?.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'fr' ? 'en' : 'fr';
    localStorage.setItem('portfolio-language', currentLanguage);
    renderAll();
});

// Active nav link on scroll
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav__link[href^="#"]')];
if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(link => {
                link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(s => observer.observe(s));
}

const yearEl = document.getElementById('current-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

renderAll();
