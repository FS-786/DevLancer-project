// Devlancer - Profile System (Vanilla JS)
// Populates sample data, renders freelancer cards and profile modal.

document.addEventListener('DOMContentLoaded', function(){
  // Sample freelancer data (8 profiles across requested skills)
  const freelancers = [
    {
      id: 'f1', name: 'Alex Johnson', photo: 'https://i.pravatar.cc/300?img=1', title: 'Web Developer', rating:4.98, projects:240, experience:6, rate:45, earnings:42000, success:98, location:'United States', bio:'Seasoned full-stack web developer focusing on modern JavaScript stacks. I deliver performant, accessible web apps.', skills:['JavaScript','React','Node.js','CSS','HTML'], portfolio:[
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=60',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=60'
      ], reviews:[{author:'Sarah K.',rating:5,text:'Alex rebuilt our frontend and increased conversions.'},{author:'M. Brooks',rating:5,text:'Fast, professional, and excellent communication.'}], available:true
    },
    {
      id: 'f2', name: 'Sarah Williams', photo:'https://i.pravatar.cc/300?img=2', title:'UI/UX Designer', rating:4.97, projects:180, experience:5, rate:60, earnings:52000, success:99, location:'Canada', bio:'I design delightful and usable interfaces for mobile and web, with a focus on usability and brand consistency.', skills:['Figma','Sketch','Prototyping','User Research'], portfolio:['https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800&q=60'], reviews:[{author:'Startup Co.',rating:5,text:'Beautiful designs that matched our brand.'}], available:false
    },
    {
      id: 'f3', name: 'Mike Chen', photo:'https://i.pravatar.cc/300?img=3', title:'Mobile App Developer', rating:4.95, projects:120, experience:7, rate:55, earnings:38000, success:96, location:'Australia', bio:'Cross-platform mobile apps with Flutter & React Native. I love shipping polished product features.', skills:['Flutter','React Native','Dart','iOS','Android'], portfolio:['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=60'], reviews:[{author:'AppLabs',rating:5,text:'Delivered a clean, on-time app.'}], available:true
    },
    {
      id: 'f4', name: 'Olivia Park', photo:'https://i.pravatar.cc/300?img=4', title:'Graphic Designer', rating:4.92, projects:300, experience:8, rate:40, earnings:62000, success:97, location:'United Kingdom', bio:'Branding, illustrations, and visual identity for startups and agencies.', skills:['Illustrator','Photoshop','Branding','Print'], portfolio:['https://images.unsplash.com/photo-1526318472351-c75fcf07027f?w=800&q=60'], reviews:[{author:'Agency X',rating:5,text:'Top quality branding work.'}], available:false
    },
    {
      id: 'f5', name: 'Emma Lee', photo:'https://i.pravatar.cc/300?img=5', title:'WordPress Expert', rating:4.90, projects:520, experience:9, rate:35, earnings:73000, success:99, location:'Philippines', bio:'Custom WordPress themes, plugins and performance tuning for business websites.', skills:['WordPress','PHP','WooCommerce','SEO'], portfolio:['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=60'], reviews:[{author:'eCommerce Co.',rating:5,text:'Handled complex WooCommerce needs superbly.'}], available:true
    },
    {
      id: 'f6', name: 'Noah Davis', photo:'https://i.pravatar.cc/300?img=6', title:'SEO Specialist', rating:4.88, projects:140, experience:6, rate:50, earnings:29000, success:94, location:'India', bio:'Data-driven SEO strategies that improve organic traffic and conversions.', skills:['SEO','Content Strategy','Analytics'], portfolio:['https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=800&q=60'], reviews:[{author:'BlogCorp',rating:5,text:'Organic traffic doubled in 3 months.'}], available:true
    },
    {
      id: 'f7', name: 'Maya Patel', photo:'https://i.pravatar.cc/300?img=7', title:'Content Writer', rating:4.99, projects:410, experience:10, rate:30, earnings:84000, success:100, location:'India', bio:'High-converting copy, blogs and technical writing tailored to your audience.', skills:['Copywriting','SEO Writing','Editing'], portfolio:['https://images.unsplash.com/photo-1496147266687-977d56c3d3a6?w=800&q=60'], reviews:[{author:'Marketing Co.',rating:5,text:'Exceptional writing and fast turnaround.'}], available:false
    },
    {
      id: 'f8', name: 'Liam Carter', photo:'https://i.pravatar.cc/300?img=8', title:'Digital Marketer', rating:4.87, projects:220, experience:5, rate:65, earnings:48000, success:95, location:'Germany', bio:'Paid media, growth experiments and conversion optimization for SaaS.', skills:['Google Ads','Facebook Ads','Analytics','CRO'], portfolio:['https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=60'], reviews:[{author:'SaaS Co.',rating:5,text:'Great ROI from ad campaigns.'}], available:true
    }
  ];

  // Helper: format numbers with commas
  function formatNumber(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}

    const grid = document.getElementById('freelancersGrid');
    const searchInput = document.getElementById('freelancerSearch');
    const filterBar = document.getElementById('filterBar');
    const hasGrid = !!grid;

  // Render freelancer cards
    function renderFreelancers(){
        if(!hasGrid) return;
        grid.innerHTML = '';
    freelancers.forEach(f => {
        const card = document.createElement('article');
            card.className = 'seller-card fade-in';
            // Link target: profile1.html ... profile8.html based on index
            const profileIndex = freelancers.indexOf(f) + 1;
            const profileHref = `profile${profileIndex}.html`;
            card.innerHTML = `
                <a href="${profileHref}" class="seller-image"><img src="${f.photo}" alt="${f.name}"></a>
                <h3><a href="${profileHref}" class="profile-name-link">${f.name}</a></h3>
                <p class="seller-title">${f.title}</p>
                <div class="rating">${renderStars(f.rating)} <span>(${f.rating.toFixed(2)})</span></div>
                <p class="seller-bio">${f.bio}</p>
                <a class="btn-contact" href="${profileHref}">View Profile</a>
            `;
            // attach data attributes for filtering/stats without changing visible layout
            card.setAttribute('data-name', f.name.toLowerCase());
            card.setAttribute('data-skills', f.skills.join('|').toLowerCase());
            card.setAttribute('data-category', f.title.toLowerCase());
            card.setAttribute('data-projects', f.projects);
            card.setAttribute('data-experience', f.experience);
            card.setAttribute('data-satisfaction', f.success);
            grid.appendChild(card);
    });
  }

    // Filtering logic
    function applyFilters(){
        if(!hasGrid) return;
        const query = (searchInput && searchInput.value || '').toLowerCase();
        const active = filterBar ? Array.from(filterBar.querySelectorAll('.filter-btn.active')).map(b=>b.dataset.filter.toLowerCase()) : [];
        const cards = Array.from(grid.querySelectorAll('.seller-card'));
        cards.forEach(card => {
            const name = card.getAttribute('data-name') || '';
            const skills = card.getAttribute('data-skills') || '';
            const category = card.getAttribute('data-category') || '';
            let visible = true;
            if(query){
                visible = name.includes(query) || skills.includes(query) || category.includes(query);
            }
            if(visible && active.length && !active.includes('all')){
                // a card matches if any active filter matches its title or skills
                visible = active.some(f => (category.includes(f) || skills.includes(f)));
            }
            card.style.display = visible ? '' : 'none';
        });
        // update stats (total visible freelancers)
        const visibleCount = cards.filter(c=> c.style.display !== 'none').length;
        const statEl = document.getElementById('statFreelancers'); if(statEl) statEl.textContent = visibleCount;
    }

    // wire search and filter buttons
    if(searchInput){
        searchInput.addEventListener('input', debounce(()=> applyFilters(), 180));
    }
    if(filterBar){
        filterBar.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function(){
                // toggle active but keep 'all' exclusive
                if(this.dataset.filter === 'all'){
                    filterBar.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
                    this.classList.add('active');
                } else {
                    filterBar.querySelector('[data-filter="all"]').classList.remove('active');
                    this.classList.toggle('active');
                }
                applyFilters();
            });
        });
        // initialize 'All' active
        const allBtn = filterBar.querySelector('[data-filter="all"]'); if(allBtn) allBtn.classList.add('active');
    }

    // simple debounce
    function debounce(fn, ms){let t;return function(){clearTimeout(t);t=setTimeout(fn,ms)}}

  // Render star icons (simple string of stars)
  function renderStars(rating){
    const full = Math.floor(rating);
    let res = '';
    for(let i=0;i<full;i++) res += '<i class="fas fa-star"></i>';
    if(rating - full >= 0.5) res += '<i class="fas fa-star-half-alt"></i>';
    return res;
  }

    // Modal elements and profile modal logic only run if modal exists
    const modalOverlay = document.getElementById('profileModal');

    if (modalOverlay) {
        const profileClose = document.getElementById('profileClose');

        // Profile fields
        const el = {
            photo: document.getElementById('profilePhoto'),
            name: document.getElementById('profileName'),
            title: document.getElementById('profileTitle'),
            rating: document.getElementById('profileRating'),
            projects: document.getElementById('profileProjects'),
            experience: document.getElementById('profileExperience'),
            rate: document.getElementById('profileRate'),
            earnings: document.getElementById('profileEarnings'),
            success: document.getElementById('profileSuccess'),
            location: document.getElementById('profileLocation'),
            bio: document.getElementById('profileBio'),
            skills: document.getElementById('profileSkills'),
            portfolio: document.getElementById('profilePortfolio'),
            reviews: document.getElementById('profileReviews'),
            availability: document.getElementById('profileAvailability')
        };

        // Open profile modal by id
        function openProfile(id){
            const f = freelancers.find(x=>x.id===id);
            if(!f) return;
            if (el.photo) el.photo.src = f.photo;
            if (el.name) el.name.textContent = f.name;
            if (el.title) el.title.textContent = f.title;
            if (el.rating) el.rating.textContent = f.rating.toFixed(2);
            if (el.projects) el.projects.textContent = f.projects;
            if (el.experience) el.experience.textContent = f.experience;
            if (el.rate) el.rate.textContent = f.rate;
            if (el.earnings) el.earnings.textContent = formatNumber(f.earnings);
            if (el.success) el.success.textContent = f.success;
            if (el.location) el.location.textContent = f.location;
            if (el.bio) el.bio.textContent = f.bio;

            // availability
            if (el.availability) {
                if(f.available){
                    el.availability.classList.remove('busy');
                    const span = el.availability.querySelector('span'); if(span) span.style.background = '#0f0';
                } else {
                    const span = el.availability.querySelector('span'); if(span) span.style.background = '#f00';
                }
            }

            // skills
            if (el.skills) {
                el.skills.innerHTML = '';
                f.skills.forEach(s => {
                    const b = document.createElement('span');
                    b.className = 'skill-badge';
                    b.textContent = s;
                    el.skills.appendChild(b);
                });
            }

            // portfolio
            if (el.portfolio) {
                el.portfolio.innerHTML = '';
                f.portfolio.forEach(src => {
                    const img = document.createElement('img');
                    img.src = src + '&auto=format&fit=crop&w=600';
                    img.alt = f.name + ' project';
                    img.addEventListener('click', ()=> window.open(src, '_blank'));
                    el.portfolio.appendChild(img);
                });
            }

            // reviews
            if (el.reviews) {
                el.reviews.innerHTML = '';
                f.reviews.forEach(r => {
                    const d = document.createElement('div'); d.className='review';
                    d.innerHTML = `<div class="author">${r.author} <span class="meta"> - ${r.rating} ★</span></div><p>${r.text}</p>`;
                    el.reviews.appendChild(d);
                });
            }

            // show modal
            modalOverlay.classList.add('show');
            modalOverlay.setAttribute('aria-hidden','false');
            document.body.style.overflow = 'hidden';
        }

        function closeProfile(){
            modalOverlay.classList.remove('show');
            modalOverlay.setAttribute('aria-hidden','true');
            document.body.style.overflow = '';
        }

        // Event delegation for View Profile buttons (if grid exists)
        if (grid) {
            grid.addEventListener('click', function(e){
                const btn = e.target.closest('button[data-id]');
                if(btn){
                    const id = btn.getAttribute('data-id');
                    openProfile(id);
                }
            });
        }

        if (profileClose) profileClose.addEventListener('click', closeProfile);
        modalOverlay.addEventListener('click', function(e){ if(e.target === modalOverlay) closeProfile(); });

        // keyboard ESC to close
        document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeProfile(); });
    }

    // hire and contact actions (guarded)
    const hireBtnEl = document.getElementById('hireBtn');
    if (hireBtnEl) {
        hireBtnEl.addEventListener('click', function(){ alert('Hire flow placeholder — integrate payment or proposal flow here.'); });
    }
    const contactBtnEl = document.getElementById('contactBtn');
    if (contactBtnEl) {
        contactBtnEl.addEventListener('click', function(){ alert('Contact flow placeholder — open chat or mailto here.'); });
    }

    // If the sellers grid already contains static seller-card elements (original site), annotate them
    if (hasGrid) {
        const existing = grid.querySelectorAll('.seller-card');
        if (existing.length === 0) {
            renderFreelancers();
        } else {
            // annotate existing static cards with data attributes from the freelancers array (by order)
            existing.forEach((card) => {
                const nameEl = card.querySelector('h3');
                const name = nameEl ? nameEl.textContent.trim().toLowerCase() : '';
                const f = freelancers.find(ff => ff.name.toLowerCase().includes(name)) || null;
                if (!f) return; // skip if no matching data
                card.setAttribute('data-name', f.name.toLowerCase());
                card.setAttribute('data-skills', f.skills.join('|').toLowerCase());
                card.setAttribute('data-category', f.title.toLowerCase());
                card.setAttribute('data-projects', f.projects);
                card.setAttribute('data-experience', f.experience);
                card.setAttribute('data-satisfaction', f.success);
                // add featured badge class if rating >= 4.97
                if (f.rating >= 4.97) {
                    if (!card.querySelector('.featured-badge')){
                        const badge = document.createElement('span');
                        badge.className = 'featured-badge'; badge.textContent = 'Featured';
                        card.insertBefore(badge, card.querySelector('h3'));
                    }
                }
            });
            applyFilters();
        }
    }

});
/* ===========================
   DEVLANCER - MAIN SCRIPT
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    initializeSmoothScroll();
    initializeNavigation();
    initializeButtons();
    initializeSearch();
    initializeAuthModal();
});

/* Smooth Scrolling for Navigation Links */
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* Navigation Active State */
function initializeNavigation() {
    window.addEventListener('scroll', function() {
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/* Button Click Handlers */
function initializeButtons() {
    // Login Button
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            openAuthModal('login');
        });
    }

    // Sign Up Button
    const signupBtn = document.querySelector('.btn-signup');
    if (signupBtn) {
        signupBtn.addEventListener('click', function() {
            openAuthModal('signup');
        });
    }

    // Contact Seller Buttons
    const contactBtns = document.querySelectorAll('.btn-contact');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Contacting seller...');
        });
    });

    // CTA Buttons
    const ctaPrimaryBtn = document.querySelector('.btn-primary');
    if (ctaPrimaryBtn) {
        ctaPrimaryBtn.addEventListener('click', function() {
            showNotification('Redirecting to freelancers...');
        });
    }

    const ctaSecondaryBtn = document.querySelector('.btn-secondary');
    if (ctaSecondaryBtn) {
        ctaSecondaryBtn.addEventListener('click', function() {
            showNotification('Redirecting to seller registration...');
        });
    }

    // Category Links
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryName = this.closest('.category-card').querySelector('h3').textContent;
            showNotification(`Browsing ${categoryName} services...`);
        });
    });
}

/* Search Functionality */
function initializeSearch() {
    const searchBtn = document.querySelector('.btn-search');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchQuery = searchInput.value.trim();
            if (searchQuery) {
                showNotification(`Searching for: "${searchQuery}"`);
                // Here you would implement actual search functionality
            } else {
                showNotification('Please enter a search query');
            }
        });
    }

    // Allow Enter key to trigger search
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

/* Notification System */
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function openAuthModal(tab) {
    const authModal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const tabs = document.querySelectorAll('.modal-tab');

    if (!authModal || !loginForm || !signupForm) {
        return;
    }

    authModal.classList.add('active');
    authModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const modalCard = authModal.querySelector('.modal-card');
    if (modalCard) {
        modalCard.focus();
    }

    if (tab === 'signup') {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
    } else {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
    }

    tabs.forEach(button => {
        button.classList.toggle('active', button.dataset.tab === tab);
    });
}

function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    if (!authModal) {
        return;
    }
    authModal.classList.remove('active');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function initializeAuthModal() {
    const authModal = document.getElementById('authModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTabs = document.querySelectorAll('.modal-tab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeAuthModal);
    }

    if (authModal) {
        authModal.addEventListener('click', function(e) {
            if (e.target === authModal) {
                closeAuthModal();
            }
        });
    }

    modalTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            openAuthModal(this.dataset.tab);
        });
    });

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            closeAuthModal();
            showNotification('Login submitted.');
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            closeAuthModal();
            showNotification('Sign Up submitted.');
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && authModal && authModal.classList.contains('active')) {
            closeAuthModal();
        }
    });
}

/* Add Animation on Scroll */
function animateOnScroll() {
    const elements = document.querySelectorAll('.category-card, .seller-card, .step, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

// Initialize animations on scroll
animateOnScroll();

/* Performance Optimization - Lazy Load Images */
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

console.log('Devlancer initialized successfully!');
