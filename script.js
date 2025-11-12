const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');

function revealCards() {
    document.querySelectorAll('.card-fade').forEach((el, i) => {
        setTimeout(() => el.classList.add('show'), 90 * i);
    });
}

function showLoaderThen(callback) {
    loader.classList.add('show');
    loaderBar.style.width = '0%';
    let progress = 0;
    const t = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 100) progress = 100;
        loaderBar.style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(t);
            setTimeout(() => {
                loader.classList.remove('show');
                loaderBar.style.width = '0%';
                if (typeof callback === 'function') callback();
            }, 320);
        }
    }, 160);
}

// Clicking site nav opens a new tab with hash (keeps previous behavior)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return; // allow modifier-click default
        const target = this.getAttribute('data-target') || this.getAttribute('href');
        if (target && target.startsWith('#')) {
            e.preventDefault();
            const base = window.location.origin + window.location.pathname;
            const url = base + target;
            window.open(url, '_blank', 'noopener');
        }
    });
});

// If loaded with hash (opened in new tab), run loader then scroll
window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (hash) {
        showLoaderThen(() => {
            const el = document.querySelector(hash);
            if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
            setTimeout(revealCards, 300);
        });
    } else {
        setTimeout(revealCards, 160);
    }
});
const toggleBtn = document.getElementById('toggleAboutBtn');
const moreAbout = document.getElementById('moreAbout');

toggleBtn.addEventListener('click', () => {
    if (moreAbout.style.display === 'none' || moreAbout.style.display === '') {
        moreAbout.style.display = 'block';
        toggleBtn.textContent = 'VIEW LESS';
        moreAbout.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        moreAbout.style.display = 'none';
        toggleBtn.textContent = 'VIEW MORE';
        window.scrollTo({ top: document.getElementById('about').offsetTop - 80, behavior: 'smooth' });
    }
});

// existing loader and reveal functions expected on page:
// function showLoaderThen(callback) { ... } and function revealCards() { ... }
// If you don't have them, this will do a simple scroll without loader:
function ensureShowExperience(targetSelector) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    // if you have a loader function, use it. Otherwise fallback:
    if (typeof showLoaderThen === 'function') {
        showLoaderThen(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // optional: fade-in children
            target.querySelectorAll('.card-fade, li, p').forEach((el, i) => setTimeout(() => el.classList.add('show'), 80 * i));
        });
    } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.querySelectorAll('.card-fade, li, p').forEach((el, i) => setTimeout(() => el.classList.add('show'), 80 * i));
    }
}

// attach to nav links with data-target/href starting with #experience
document.querySelectorAll('.nav-link').forEach(link => {
    const target = (link.getAttribute('data-target') || link.getAttribute('href') || '');
    if (target === '#experience') {
        link.addEventListener('click', function (e) {
            // preserve modifier key behavior
            if (e.ctrlKey || e.metaKey || e.shiftKey) return;
            e.preventDefault();
            ensureShowExperience(target);
            // if you want link to open in new tab instead, comment out above and use:
            // window.open(window.location.pathname + target, '_blank');
        });
    }
});


// animate skill bars when #skills enters viewport
(function () {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = skillsSection.querySelectorAll('.bar span');
                bars.forEach((span, i) => {
                    // read target width from data attribute
                    const target = span.getAttribute('data-width') || '0%';
                    // small stagger for nicer look
                    setTimeout(() => {
                        // add active class to parent for shimmer
                        span.parentElement.classList.add('active');
                        // set width to trigger CSS transition
                        span.style.width = target;
                        // remove shimmer class after animation
                        setTimeout(() => span.parentElement.classList.remove('active'), 1400);
                    }, i * 120);
                });
                obs.unobserve(skillsSection);
            }
        });
    }, { threshold: 0.25 });

    observer.observe(skillsSection);
})();
// Simple portfolio filter logic (keeps it flexible for future filters)
document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    // If there's only "Show All" no filtering is needed, but keep behavior ready.
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Make clicked button active
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Show / hide items
            items.forEach(item => {
                // if filter is 'all' show everything
                if (!filter || filter === 'all') {
                    item.style.display = 'block';
                    // small reveal animation
                    item.style.opacity = 0;
                    setTimeout(() => item.style.opacity = 1, 20);
                } else {
                    const cat = item.getAttribute('data-category');
                    if (cat === filter) {
                        item.style.display = 'block';
                        item.style.opacity = 0;
                        setTimeout(() => item.style.opacity = 1, 20);
                    } else {
                        item.style.opacity = 0;
                        // wait for fade then hide
                        setTimeout(() => item.style.display = 'none', 240);
                    }
                }
            });
        });
    });

    // Optional: make portfolio items clickable to open image in a new tab
    document.querySelectorAll('.portfolio-box img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            window.open(img.src, '_blank', 'noopener');
        });
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const section = document.querySelector(targetId);
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 60,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Multiple file download logic
document.getElementById('downloadAllBtn').addEventListener('click', function () {
    // List of files to download (add as many as you want)
    const files = [
        'resume.pdf',
        'resume.docx',
        'portfolio.zip'
    ];

    // Loop through each file and trigger download
    files.forEach((file, index) => {
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = file;
            link.download = file.split('/').pop();
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, index * 800); // small delay between each file (in ms)
    });
});
(async function () {
    const btn = document.getElementById('downloadAllBtn');
    if (!btn) return;

    // Put correct relative or absolute paths here
    const files = [
        'resume.pdf',
        'resume.docx',
        'portfolio.zip'
    ];

    // Optionally: set a single-zip fallback URL (create this server-side if possible)
    const fallbackZip = 'all-resumes.zip'; // provide this file if you prefer single-file fallback

    // helper to check file exists using HEAD
    async function exists(url) {
        try {
            const res = await fetch(url, { method: 'HEAD' });
            return res.ok;
        } catch (e) {
            return false;
        }
    }

    // trigger a download for a single URL
    function triggerDownload(url) {
        const a = document.createElement('a');
        a.href = url;
        // prefer to set download filename only for same-origin resources
        a.download = url.split('/').pop();
        // required for Firefox: the element must be in the DOM
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    // attempt to download multiple files with checks and small delays
    async function downloadAll() {
        // show quick UI feedback
        btn.disabled = true;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Preparing...';

        // check files exist
        const checks = await Promise.all(files.map(f => exists(f)));
        const missing = files.filter((f, i) => !checks[i]);

        if (missing.length > 0) {
            // If missing files, offer fallback to a single zip if present
            btn.disabled = false;
            btn.innerHTML = originalText;
            const zipOk = await exists(fallbackZip);
            if (zipOk) {
                if (confirm(`Some files are missing:\n\n${missing.join('\n')}\n\nWould you like to download a single ZIP of all resumes instead?`)) {
                    triggerDownload(fallbackZip);
                }
            } else {
                alert(`These files were not found on the server:\n\n${missing.join('\n')}\n\nPlease check the file paths or upload them to the server.`);
            }
            return;
        }

        // All files exist — try downloading them one-by-one with a short delay
        for (let i = 0; i < files.length; i++) {
            try {
                triggerDownload(files[i]);
            } catch (e) {
                console.error('Download failed for', files[i], e);
            }
            await new Promise(r => setTimeout(r, 700)); // small delay between downloads
        }

        // restore button
        btn.disabled = false;
        btn.innerHTML = originalText;
    }

    btn.addEventListener('click', downloadAll);
})();
