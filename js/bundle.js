
// --- JOB DATA ---
const mockJobs = [
    {
        "id": "1",
        "title": "Machine Learning Engineer",
        "company": "OpenAI",
        "location": "San Francisco, CA",
        "salary": "$200k - $370k",
        "tags": ["Python", "PyTorch", "LLM"],
        "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/1024px-OpenAI_Logo.svg.png",
        "image": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
        "description": "Join the team building safe AGI.",
        "applyUrl": "https://openai.com/careers"
    },
    {
        "id": "2",
        "title": "Product Designer",
        "company": "Airbnb",
        "location": "Remote",
        "salary": "$140k - $220k",
        "tags": ["Figma", "Design Systems", "UX"],
        "logo": "https://a0.muscache.com/airbnb/static/logos/belo-200x200-4d851c5b28f61931bf1df2c66f9122ed.png",
        "image": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
        "description": "Design world-class experiences.",
        "applyUrl": "https://careers.airbnb.com"
    },
    {
        "id": "3",
        "title": "Frontend Developer",
        "company": "Vercel",
        "location": "Remote",
        "salary": "$150k - $200k",
        "tags": ["Next.js", "React", "TypeScript"],
        "logo": "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png",
        "image": "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80",
        "description": "Build the platform for the frontend cloud.",
        "applyUrl": "https://vercel.com/careers"
    }
];

// --- ONBOARDING VIEW ---
const OnboardingView = {
    render(container, onComplete) {
        container.innerHTML = '';
        const data = {};

        const renderStep1 = () => {
            container.innerHTML = `
                <div style="padding: 40px 20px; text-align: center; height:100%; display:flex; flex-direction:column; justify-content:center;">
                    <h1 style="margin-bottom: 20px;">Welcome to<br><span style="color:#FF8E53">JobSwipe</span></h1>
                    <p style="color:#a0a0b0; margin-bottom: 40px;">Find your dream job with AI.<br>Let's get started.</p>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" id="email-input" class="form-input" placeholder="you@example.com">
                    </div>
                    <button id="next-btn" class="btn-block btn-primary">Continue</button>
                    <p style="margin-top:20px; font-size: 0.8rem; color:#666;">Trusted by 10,000+ job seekers</p>
                </div>
            `;
            setTimeout(() => {
                document.getElementById('next-btn').onclick = () => {
                    const email = document.getElementById('email-input').value;
                    if (email) { data.email = email; renderStep2(); }
                    else alert('Please enter your email.');
                };
            }, 0);
        };

        const renderStep2 = () => {
            container.innerHTML = `
                <div style="padding: 40px 20px; text-align: center; height:100%; display:flex; flex-direction:column; justify-content:center;">
                    <h2 style="margin-bottom: 10px; color:#fff;">Verify Email</h2>
                    <p style="color:#a0a0b0; margin-bottom: 30px;">We sent a code to <b>${data.email}</b><br>(Demo Code: 0000)</p>
                    <div class="form-group">
                        <input type="text" id="otp-input" class="form-input" style="text-align:center; letter-spacing: 5px; font-size: 1.5rem;" placeholder="0000" maxlength="4">
                    </div>
                    <button id="verify-btn" class="btn-block btn-primary">Verify</button>
                </div>
            `;
            setTimeout(() => {
                document.getElementById('verify-btn').onclick = () => {
                    if (document.getElementById('otp-input').value === '0000') renderStep3();
                    else alert('Incorrect code. Try 0000');
                };
            }, 0);
        };

        const renderStep3 = () => {
            container.innerHTML = `
                <div style="padding: 30px 20px; height:100%; display:flex; flex-direction:column; justify-content:center;">
                    <h2 style="margin-bottom: 20px; color:#fff;">Your Profile</h2>
                    
                    <div class="form-group">
                        <label class="form-label">Full Name</label>
                        <input type="text" id="name-input" class="form-input" placeholder="Enter Name">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Target Role</label>
                        <input type="text" id="target-role-input" class="form-input" placeholder="e.g. Frontend Engineer">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Years of Experience</label>
                        <input type="number" id="exp-input" class="form-input" placeholder="3">
                    </div>
                    <button id="save-profile-btn" class="btn-block btn-primary" style="margin-top:30px;">Start Swiping</button>
                </div>
            `;
            setTimeout(() => {
                document.getElementById('save-profile-btn').onclick = () => {
                    data.name = document.getElementById('name-input').value;
                    data.role = document.getElementById('target-role-input').value;
                    data.experience = document.getElementById('exp-input').value;
                    localStorage.setItem('jobswipe_user', JSON.stringify(data));
                    onComplete(); // Call callback to switch to App
                };
            }, 0);
        };

        renderStep1();
    }
};

// --- SWIPE LOGIC ---
class SwipeDeck {
    constructor(container, onSwipe) {
        this.container = container;
        this.onSwipe = onSwipe;
        this.cards = [];
    }

    addCard(element) {
        this.cards.push(element);
        this.container.appendChild(element);
        this.initCard(element);
    }

    initCard(card) {
        this.updateCardStyles();
        let isDragging = false;
        let startX = 0, startY = 0, currentX = 0, currentY = 0;
        let isScrolling = false;

        const onStart = (e) => {
            isDragging = true;
            isScrolling = false;
            startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
            card.style.transition = 'none';
        };

        const onMove = (e) => {
            if (!isDragging) return;
            const x = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            const y = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;

            const deltaX = x - startX;
            const deltaY = y - startY;

            if (!isScrolling) {
                if (Math.abs(deltaY) > 10 && Math.abs(deltaY) > Math.abs(deltaX)) {
                    isScrolling = true;
                    isDragging = false;
                    return;
                }
            }

            if (!isScrolling) {
                if (e.cancelable) e.preventDefault();
                currentX = deltaX;
                currentY = deltaY;
                const rotation = currentX * 0.05;
                card.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotation}deg)`;

                const opacity = Math.min(Math.abs(currentX) / 100, 1);
                if (currentX > 0) card.querySelector('.status-like').style.opacity = opacity;
                if (currentX < 0) card.querySelector('.status-nope').style.opacity = opacity;
            }
        };

        const onEnd = () => {
            if (isScrolling) { isScrolling = false; return; }
            if (!isDragging) return;
            isDragging = false;
            card.style.transition = 'transform 0.3s ease';

            if (Math.abs(currentX) > 120) {
                const dir = currentX > 0 ? 'right' : 'left';
                this.handleSwipe(card, dir);
            } else {
                card.style.transform = 'translate(0,0) rotate(0)';
                card.querySelector('.status-like').style.opacity = 0;
                card.querySelector('.status-nope').style.opacity = 0;
            }
            currentX = 0; currentY = 0;
        };

        card.addEventListener('touchstart', onStart, { passive: true });
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onEnd);
        card.addEventListener('mousedown', onStart);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
    }

    handleSwipe(card, dir) {
        const flyX = dir === 'right' ? window.innerWidth : -window.innerWidth;
        card.style.transform = `translate(${flyX}px, 50px) rotate(${dir === 'right' ? 20 : -20}deg)`;

        setTimeout(() => { card.remove(); }, 300);
        this.cards.pop();
        this.updateCardStyles();
        this.onSwipe(dir, card.dataset.id);
    }

    updateCardStyles() {
        this.cards.forEach((card, index) => {
            const i = this.cards.length - 1 - index;
            card.style.zIndex = index;
            if (i > 0) {
                card.style.transform = `scale(${1 - i * 0.05}) translateY(${i * 10}px)`;
                card.style.opacity = i > 3 ? 0 : 1;
            } else {
                card.style.transform = 'scale(1) translateY(0)';
                card.style.opacity = 1;
            }
        });
    }

    swipeTop(dir) {
        if (this.cards.length === 0) return;
        this.handleSwipe(this.cards[this.cards.length - 1], dir);
    }
}

// --- APP ---
class App {
    constructor() {
        this.container = document.getElementById('card-container');
        this.emptyState = document.querySelector('.empty-state');
        this.init();
    }

    init() {
        // AUTH CHECK
        const user = localStorage.getItem('jobswipe_user');

        if (!user) {
            this.showOnboarding();
        } else {
            this.startApp();
        }
    }

    showOnboarding() {
        document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
        document.getElementById('view-onboarding').style.display = 'block';
        document.getElementById('bottom-nav').style.display = 'none';
        const topBar = document.querySelector('.top-bar');
        if (topBar) topBar.style.display = 'none';

        OnboardingView.render(document.getElementById('view-onboarding'), () => {
            // Once done
            this.startApp();
        });
    }

    startApp() {
        document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
        document.getElementById('view-home').style.display = 'flex';
        document.getElementById('bottom-nav').style.display = 'flex';
        const topBar = document.querySelector('.top-bar');
        if (topBar) topBar.style.display = 'flex';

        this.renderDeck();
        this.setupNav();

        // Controls
        const passBtn = document.getElementById('pass-btn');
        if (passBtn) passBtn.onclick = () => this.deck && this.deck.swipeTop('left');
        const applyBtn = document.getElementById('apply-btn');
        if (applyBtn) applyBtn.onclick = () => this.deck && this.deck.swipeTop('right');

        // Reset
        const resetBtn = document.getElementById('reset-btn');
        if (resetBtn) resetBtn.onclick = () => {
            localStorage.clear();
            window.location.reload();
        };
    }

    renderDeck() {
        this.container.innerHTML = '';
        this.container.appendChild(this.emptyState);

        const applied = JSON.parse(localStorage.getItem('jobswipe_applied') || '[]');
        const appliedIds = applied.map(a => a.jobId);

        const jobs = mockJobs.filter(j => !appliedIds.includes(j.id));

        if (jobs.length === 0) {
            this.emptyState.style.display = 'flex';
            this.emptyState.style.flexDirection = 'column';
            this.emptyState.style.alignItems = 'center';
            this.emptyState.style.justifyContent = 'center';
            this.emptyState.style.height = '100%';
        } else {
            this.emptyState.style.display = 'none';
            this.deck = new SwipeDeck(this.container, (dir, id) => {
                if (dir === 'right') {
                    const job = mockJobs.find(j => j.id == id);
                    if (job && job.applyUrl) window.open(job.applyUrl, '_blank');
                    const newApplied = [...applied, { jobId: id, date: new Date() }];
                    localStorage.setItem('jobswipe_applied', JSON.stringify(newApplied));
                }
                if (this.deck.cards.length === 0) this.emptyState.style.display = 'flex';
            });

            jobs.forEach(job => {
                const el = document.createElement('div');
                el.className = 'job-card';
                el.dataset.id = job.id;
                el.innerHTML = `
                    <div class="card-image" style="background-image: url('${job.image}')">
                         <div class="status-indicator status-like">APPLY</div>
                         <div class="status-indicator status-nope">PASS</div>
                    </div>
                    <div class="card-content">
                        <div class="job-title">${job.title}</div>
                        <div class="company-name">${job.company} • ${job.location}</div>
                        <div class="job-tags">${job.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
                        <div class="job-desc">${job.description}</div>
                    </div>
                `;
                this.deck.addCard(el);
            });
        }
    }

    setupNav() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.onclick = () => {
                const target = btn.dataset.target;
                document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
                document.getElementById('view-' + target).style.display = 'flex';
                document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b === btn));

                const controls = document.querySelector('.controls');
                if (controls) controls.style.display = target === 'home' ? 'flex' : 'none';

                if (target === 'profile') this.renderProfile();
                if (target === 'applied') this.renderApplied();
            };
        });
    }

    renderProfile() {
        const container = document.getElementById('profile-form-container');
        if (!container) return;

        const user = JSON.parse(localStorage.getItem('jobswipe_user') || '{}');
        const initials = (user.name || 'Me').slice(0, 2).toUpperCase();

        container.innerHTML = `
            <div class="profile-header-large">
                <div class="avatar-large">${initials}</div>
                <div class="profile-name-display">${user.name || 'Set your name'}</div>
            </div>

            <div class="form-group">
                <label class="form-label">Full Name</label>
                <input class="form-input" id="p-name" value="${user.name || ''}" placeholder="e.g. Sarah Connor">
            </div>
            
            <div class="form-group">
                <label class="form-label">Target Role</label>
                <input class="form-input" id="p-role" value="${user.role || ''}" placeholder="e.g. Senior Developer">
            </div>
            
            <div class="form-group">
                <label class="form-label">Experience (Years)</label>
                <input class="form-input" type="number" id="p-exp" value="${user.experience || ''}" placeholder="5">
            </div>
            
            <div class="form-group">
                <label class="form-label">Skills</label>
                <textarea class="form-input" id="p-skills" rows="3" placeholder="React, TypeScript, AI...">${user.skills || ''}</textarea>
            </div>

            <button class="btn-block btn-primary" id="save-profile-bottom">Save Profile</button>
            <button class="btn-block btn-logout" id="logout-btn">Log Out</button>
            <div style="height: 40px;"></div>
        `;

        setTimeout(() => {
            const saveBtn = document.getElementById('save-profile-bottom');
            if (saveBtn) saveBtn.onclick = () => {
                const updated = {
                    name: document.getElementById('p-name').value,
                    role: document.getElementById('p-role').value,
                    experience: document.getElementById('p-exp').value,
                    skills: document.getElementById('p-skills').value
                };
                localStorage.setItem('jobswipe_user', JSON.stringify(updated));
                this.renderProfile();
                saveBtn.innerText = 'Saved!';
                setTimeout(() => saveBtn.innerText = 'Save Profile', 1500);
            };

            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) logoutBtn.onclick = () => {
                if (confirm('Log out and clear data?')) {
                    localStorage.clear();
                    window.location.reload();
                }
            };
        }, 0);
    }

    renderApplied() {
        const container = document.getElementById('applied-list');
        if (!container) return;

        const applied = JSON.parse(localStorage.getItem('jobswipe_applied') || '[]');

        if (applied.length === 0) {
            container.innerHTML = '<div style="text-align:center; color:#888; margin-top:50px;">No applications yet</div>';
            return;
        }

        container.innerHTML = '';
        [...applied].reverse().forEach(app => {
            const job = mockJobs.find(j => j.id == app.jobId);
            if (!job) return;

            const item = document.createElement('div');
            item.style.display = 'flex';
            item.style.alignItems = 'center';
            item.style.padding = '15px';
            item.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            item.style.gap = '15px';

            item.innerHTML = `
                <img src="${job.logo}" style="width:40px; height:40px; border-radius:8px; background:#fff; object-fit:contain; padding:2px;">
                <div style="flex:1;">
                    <div style="color:#fff; font-weight:bold;">${job.title}</div>
                    <div style="color:#aaa; font-size:0.9rem;">${job.company}</div>
                </div>
                <div style="color:#4cd964; font-weight:bold;">Sent</div>
            `;
            container.appendChild(item);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => { window.app = new App(); });
