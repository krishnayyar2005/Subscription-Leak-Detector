// ========================================================================
// [ESSARA FRONTEND ARCHITECTURE & STATE]
// ========================================================================
// Design rationale: Multi-page vanilla architecture without a client-side router.
// A single shared script powers all views and conditionally renders components
// based on DOM container presence.
//
// State & LocalStorage keys:
//   - 'essara_token': JWT Bearer token issued upon login/registration
//   - 'essara_session': Cached user metadata { id, name, email }
//   - 'essara_theme': UI mode ('light' | 'dark')
//   - 'essara_currency': Preferred display currency ('USD' | 'EUR' | 'GBP' | 'INR')
//   - 'essara_budget_<userId>': Monthly budget threshold per user ID
//
// How page routing works:
//   renderDashboard() checks for unique DOM element IDs on each page:
//   1. #stat-active-subs             -> Overview / Dashboard
//   2. #subscriptions-list-container  -> Subscriptions management
//   3. #overlaps-list-container      -> Overlaps detector
//   4. #view-reports                 -> Reports breakdown
//   5. #view-budget                  -> Budget planner
//   6. #view-calendar                -> Renewal calendar
// ========================================================================

// Apply theme immediately to avoid flash of wrong theme as much as possible
(function () {
    try {
        var theme = localStorage.getItem('essara_theme');
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        }
    } catch (e) { }
})();

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // Theme Toggle
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? (document.getElementById('theme-icon') || themeToggleBtn.querySelector('.material-symbols-outlined')) : null;
    const htmlElement = document.documentElement;

    // Set initial icon based on current class
    if (themeIcon) {
        themeIcon.textContent = htmlElement.classList.contains('dark') ? 'light_mode' : 'dark_mode';
    }

    if (themeToggleBtn && !themeToggleBtn._essaraThemeBound) {
        themeToggleBtn._essaraThemeBound = true;
        themeToggleBtn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            const isDark = htmlElement.classList.contains('dark');
            localStorage.setItem('essara_theme', isDark ? 'dark' : 'light');
            if (themeIcon) themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
        });
    }

    // ==========================================
    // Mobile Menu
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
            if (mobileMenu.classList.contains('active')) {
                if (icon) icon.textContent = 'close';
            } else {
                if (icon) icon.textContent = 'menu';
            }
        });
    }

    // ==========================================
    // Smooth Scrolling
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const menuIcon = mobileMenuBtn.querySelector('.material-symbols-outlined');
                    if (menuIcon) menuIcon.textContent = 'menu';
                }

                // Scroll to target with offset for fixed navbar
                const headerOffset = 64; // height of navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // Entrance Animations (Intersection Observer)
    // ==========================================
    const animatedElements = document.querySelectorAll('.animate-fade-in');

    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: stop observing once animated
                    // observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    }

    // ==========================================
    // Authentication (Login / Signup)
    // ==========================================
    const loginForm = document.getElementById('form-login');
    const signupForm = document.getElementById('form-signup');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const errorBanner = document.getElementById('error-banner');
    const errorMessage = document.getElementById('error-message');

    // 1. Session Check & Route Guard
    const sessionData = localStorage.getItem('essara_session');
    const token = localStorage.getItem('essara_token');
    const currentPath = window.location.pathname;
    const isLogin = currentPath.endsWith('login.html');
    const isLanding = currentPath.endsWith('index.html') || (currentPath.endsWith('/') && !currentPath.includes('dashboard'));

    if (sessionData && !token) {
        localStorage.removeItem('essara_session');
        if (!isLogin) {
            window.location.replace('../login/login.html');
            return;
        }
    }

    if (sessionData && token) {
        // If logged in and on login page, redirect to dashboard
        if (isLogin && loginForm) {
            document.body.innerHTML = '<div class="auth-main"><div class="text-center"><span class="material-symbols-outlined font-display text-primary animate-fade-in" style="font-size:48px; font-variation-settings: \'FILL\' 1;">sync</span><h2 class="font-headline mt-4">Redirecting to Dashboard...</h2></div></div>';
            setTimeout(() => {
                window.location.href = '../dashboard/dashboard.html';
            }, 800);
            return; // stop executing further auth logic
        }
    } else {
        // If NOT logged in, and NOT on an unprotected page (login/landing), block access
        if (!isLogin && !isLanding) {
            // Protected pages are 1 level deep
            window.location.replace('../login/login.html');
            return;
        }
    }

    // 1.5 Profile Dropdown & Logout Logic
    const profileContainer = document.getElementById('profile-menu-container');
    const profileIcon = document.getElementById('profile-icon');
    const profileDropdown = document.getElementById('profile-dropdown');
    const logoutBtn = document.getElementById('logout-btn');
    const userNameEl = document.getElementById('user-display-name');
    const userEmailEl = document.getElementById('user-display-email');

    // Populate user data in the dropdown
    if (sessionData && userNameEl && userEmailEl) {
        try {
            const user = JSON.parse(sessionData);
            userNameEl.textContent = user.name || 'User';
            userEmailEl.textContent = user.email || '';
        } catch (e) { }
    }

    // 2. Tab Switching Logic
    if (loginForm && signupForm && tabLogin && tabSignup) {
        const switchTab = (tab) => {
            errorBanner.classList.add('hidden');

            // clear inputs and errors
            document.querySelectorAll('.form-input').forEach(input => {
                input.value = '';
                input.classList.remove('has-error');
            });

            if (tab === 'login') {
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');

                tabLogin.classList.add('auth-tab-active');
                tabLogin.classList.remove('auth-tab-inactive');
                tabSignup.classList.add('auth-tab-inactive');
                tabSignup.classList.remove('auth-tab-active');

                // Update URL hash without jumping
                history.pushState("", document.title, window.location.pathname + window.location.search);
            } else {
                signupForm.classList.remove('hidden');
                loginForm.classList.add('hidden');

                tabSignup.classList.add('auth-tab-active');
                tabSignup.classList.remove('auth-tab-inactive');
                tabLogin.classList.add('auth-tab-inactive');
                tabLogin.classList.remove('auth-tab-active');

                // Update URL hash
                window.location.hash = 'signup';
            }
        };

        tabLogin.addEventListener('click', () => switchTab('login'));
        tabSignup.addEventListener('click', () => switchTab('signup'));

        // Handle direct URL hash loading
        if (window.location.hash === '#signup') {
            switchTab('signup');
        }

        // 3. Form Validation & Submission
        const showError = (msg) => {
            errorMessage.textContent = msg;
            errorBanner.classList.remove('hidden');
        };

        const clearErrors = () => {
            errorBanner.classList.add('hidden');
            document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
        };

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearErrors();

            const emailInput = document.getElementById('login-email');
            const passInput = document.getElementById('login-password');
            const email = emailInput.value.trim();
            const password = passInput.value;

            if (!email) {
                emailInput.classList.add('has-error');
                showError('Email is required.');
                return;
            }
            if (!password) {
                passInput.classList.add('has-error');
                showError('Password is required.');
                return;
            }

            const submitBtn = loginForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            try {
                const res = await apiRequest('/auth/login', 'POST', { email, password });
                if (res.ok) {
                    localStorage.setItem('essara_token', res.data.token);
                    localStorage.setItem('essara_session', JSON.stringify({
                        id: res.data.user.id,
                        email: res.data.user.email,
                        name: res.data.user.name
                    }));
                    window.location.reload(); // Will trigger the session check and redirect
                } else {
                    showError(res.data && res.data.message ? res.data.message : 'Invalid email or password.');
                }
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });

        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearErrors();

            const nameInput = document.getElementById('signup-name');
            const emailInput = document.getElementById('signup-email');
            const passInput = document.getElementById('signup-password');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const password = passInput.value;

            let hasError = false;

            const hasMinLength = password.length >= 8;
            const hasUppercase = /[A-Z]/.test(password);
            const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

            if (!name) { nameInput.classList.add('has-error'); hasError = true; }
            if (!email || !email.includes('@')) { emailInput.classList.add('has-error'); hasError = true; }
            if (!hasMinLength || !hasUppercase || !hasSpecialChar) { passInput.classList.add('has-error'); hasError = true; }

            if (hasError) {
                showError('Please fix the errors highlighted below.');
                if (password.length > 0 && (!hasMinLength || !hasUppercase || !hasSpecialChar)) {
                    showError('Password must be at least 8 characters and include one uppercase letter and one special character.');
                }
                return;
            }

            const submitBtn = signupForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            try {
                const res = await apiRequest('/auth/register', 'POST', { name, email, password });
                if (res.ok) {
                    window.location.href = '../login/login.html';
                } else {
                    const msg = (res.data && res.data.errors && res.data.errors.length)
                        ? res.data.errors.join(' ')
                        : (res.data && res.data.message ? res.data.message : 'Registration failed.');
                    showError(msg);
                    if (res.status === 409) {
                        emailInput.classList.add('has-error');
                    }
                }
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    // ==========================================
    // Dashboard SPA Logic
    // ==========================================
    const dashboardNav = document.getElementById('dashboard-nav') || document.getElementById('topnav');
    if (dashboardNav) {
        // 1. Auth Guard
        const session = JSON.parse(localStorage.getItem('essara_session'));
        if (!session) {
            window.location.href = '../login/login.html';
            return;
        }

        // 2. State Management
        let subs = await fetchSubscriptions();
        let analysis = await fetchAnalysis();
        const savedBudgetRaw = localStorage.getItem('essara_budget_' + session.id);
        let budget = savedBudgetRaw ? parseFloat(savedBudgetRaw) : null;
        let currentCurrency = localStorage.getItem('essara_currency') || 'USD';

        const currencyRates = { 'USD': 1, 'EUR': 0.92, 'GBP': 0.79, 'INR': 83.00 };
        const currencySymbols = { 'USD': '$', 'EUR': '€', 'GBP': '£', 'INR': '₹' };

        const saveBudget = () => localStorage.setItem('essara_budget_' + session.id, budget.toString());

        // 3. Core Helpers
        const normalizeCost = (cost, cycle) => {
            const c = parseFloat(cost);
            if (cycle === 'Weekly') return c * 4.345;
            if (cycle === 'Yearly') return c / 12;
            return c; // Monthly
        };

        const formatMoney = (amount) => {
            const converted = amount * currencyRates[currentCurrency];
            return currencySymbols[currentCurrency] + converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        };

        // Subscription overlaps and leaks calculated by the Express API analysis endpoint
        const getOverlaps = () => {
            if (!analysis || !analysis.overlaps || !analysis.overlaps.overlaps) {
                return { overlaps: [], totalLeak: 0 };
            }

            const overlaps = [];
            analysis.overlaps.overlaps.forEach(entry => {
                const rawItems = [entry.keep, ...(entry.redundant || [])];
                const items = [];
                rawItems.forEach(item => {
                    if (!item) return;
                    const matchedSub = subs.find(s => s.id === item.id);
                    if (matchedSub) {
                        items.push(matchedSub);
                    }
                });

                if (items.length > 0) {
                    overlaps.push({
                        category: entry.category,
                        items: items,
                        leak: entry.monthlyLeak
                    });
                }
            });

            const totalLeak = analysis.overlaps.totalMonthlyLeak || 0;
            return { overlaps, totalLeak };
        };

        // Total monthly spend calculated by the Express API analysis endpoint
        const getMonthlyTotal = () => (analysis && analysis.summary ? analysis.summary.monthlyTotal : 0);

        // 4. Tab Routing
        // Removed: Navigation is now handled natively via multi-page HTML links

        // 5. Render Functions
        const renderDashboard = () => {
            if (document.getElementById('stat-active-subs')) renderOverview();
            if (document.getElementById('subscriptions-list-container')) renderSubscriptions();
            if (document.getElementById('overlaps-list-container')) renderOverlaps();
            if (document.getElementById('view-reports')) renderReports();
            if (document.getElementById('view-budget')) renderBudget();
            if (document.getElementById('view-calendar')) renderCalendar();
        };

        const renderOverview = () => {
            const monthlyTotal = getMonthlyTotal();
            const { overlaps, totalLeak } = getOverlaps();

            const activeSubsEl = document.getElementById('stat-active-subs');
            if (!activeSubsEl) return;

            activeSubsEl.textContent = subs.length;
            document.getElementById('stat-monthly-spend').textContent = formatMoney(monthlyTotal);
            document.getElementById('stat-annual-approx').textContent = '≈ ' + formatMoney(monthlyTotal * 12) + '/yr';

            document.getElementById('stat-projected-leak').textContent = formatMoney(totalLeak * 12);

            const budgetStatusEl = document.getElementById('stat-budget-status');
            const budgetTextEl = document.getElementById('stat-budget-text');
            if (budgetStatusEl && budgetTextEl) {
                if (budget === null) {
                    budgetStatusEl.textContent = 'Not set';
                    budgetStatusEl.className = 'stat-card__value stat-card__value--mono';
                    budgetTextEl.textContent = 'Click to set monthly budget';
                    budgetTextEl.className = 'stat-card__change';
                } else {
                    const yearlyBudget = budget * 12;
                    const yearlySpend = monthlyTotal * 12;
                    const remaining = yearlyBudget - yearlySpend;
                    budgetStatusEl.textContent = formatMoney(remaining);

                    if (remaining < 0) {
                        budgetStatusEl.className = 'stat-card__value stat-card__value--mono stat-card__value--error';
                        budgetTextEl.className = 'stat-card__change stat-card__change--error';
                        budgetTextEl.textContent = 'Over budget';
                    } else {
                        budgetStatusEl.className = 'stat-card__value stat-card__value--mono';
                        budgetTextEl.className = 'stat-card__change stat-card__change--success';
                        budgetTextEl.textContent = 'Remaining this year';
                    }
                }
            }

            // Leak Tide Update
            const leakTidePctEl = document.getElementById('leak-tide-percentage');
            if (leakTidePctEl) {
                let leakPct = 0;
                if (monthlyTotal > 0) {
                    leakPct = Math.round((totalLeak / monthlyTotal) * 100);
                }
                leakTidePctEl.textContent = `${leakPct}%`;

                const waveFillEl = document.getElementById('leak-tide-fill');
                if (waveFillEl) {
                    waveFillEl.style.height = `${leakPct}%`;
                }

                const leakAmountEl = document.getElementById('leak-tide-amount');
                if (leakAmountEl) {
                    leakAmountEl.textContent = formatMoney(totalLeak);
                }
            }

            const overviewOverlaps = document.getElementById('dashboard-overlaps-container');
            if (overviewOverlaps) {
                overviewOverlaps.innerHTML = overlaps.slice(0, 3).map(o => `
<div class="border-2 border-on-surface rounded-xl p-space-md bg-surface-container-lowest flex flex-col gap-space-md shadow-[2px_2px_0px_#1a1a28]">
    <div class="flex items-center justify-between border-b border-outline-variant pb-space-xs">
        <span class="font-label-lg text-label-lg uppercase tracking-wide text-on-surface flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-primary"></span>
            ${o.category}
        </span>
        <span class="font-label-sm text-label-sm text-tertiary font-bold bg-tertiary-fixed px-2 py-0.5 rounded-full border border-on-surface">
            -$${(o.leak * 12).toFixed(2)}/yr potential leak
        </span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md items-center">
        ${o.items.map((item, idx) => `
        <div class="p-space-sm bg-surface-container-low border-2 border-on-surface rounded-lg flex items-center justify-between">
            <div class="flex items-center gap-space-sm">
                <div class="w-9 h-9 rounded-lg bg-surface-container-lowest border border-on-surface flex items-center justify-center font-headline-sm text-headline-sm ${idx === 0 ? 'text-primary' : 'text-tertiary'}">
                    <span class="material-symbols-outlined text-xl">category</span>
                </div>
                <div class="flex flex-col ml-2">
                    <span class="font-title-md text-title-md text-on-surface font-bold">${item.name}</span>
                    <span class="font-body-sm text-body-sm text-on-surface-variant">${formatMoney(normalizeCost(item.cost, item.cycle))}/mo</span>
                </div>
            </div>
            ${idx === 0 
                ? `<span class="px-2.5 py-1 bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold rounded-full border border-on-surface flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs">done</span> Kept
                   </span>`
                : `<button class="px-3 py-1 bg-tertiary-container text-on-error font-label-sm text-label-sm font-bold rounded-lg border-2 border-on-surface shadow-[2px_2px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#1a1a28] transition-all whitespace-nowrap" type="button" onclick="window.deleteSub('${item.id}')">
                    Mark Redundant
                   </button>`
            }
        </div>
        `).join('')}
    </div>
</div>
                `).join('') || '<p class="font-body-sm text-on-surface-variant p-4">No overlaps identified.</p>';
            }

            // Upcoming
            const today = new Date();
            const upcoming = subs.map(s => {
                const date = new Date(s.date);
                if (date < today) date.setMonth(date.getMonth() + 1); // rough Next Billing Date
                const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
                return { ...s, diffDays };
            }).filter(s => s.diffDays >= 0).sort((a, b) => a.diffDays - b.diffDays).slice(0, 3);
            
            const upcomingContainer = document.getElementById('dashboard-upcoming-container');
            if (upcomingContainer) {
                upcomingContainer.innerHTML = upcoming.map((s, index) => `
<div class="${index === 0 ? 'pt-space-xs' : 'pt-space-sm'} flex items-center justify-between gap-space-sm">
    <div class="flex items-center gap-space-sm">
        <div class="w-10 h-10 rounded-lg bg-surface-container-high border-2 border-on-surface flex items-center justify-center font-headline-sm text-headline-sm text-on-surface">
            <span class="material-symbols-outlined text-lg">event</span>
        </div>
        <div class="flex flex-col">
            <span class="font-title-md text-title-md text-on-surface">${s.name}</span>
            <span class="inline-block px-2 py-0.5 bg-surface-container-highest text-on-surface border border-on-surface rounded text-label-sm font-label-sm w-fit font-bold mt-0.5">
                ${s.diffDays === 0 ? 'Today' : 'In ' + s.diffDays + ' days'}
            </span>
        </div>
    </div>
    <div class="text-right">
        <div class="font-tabular-stat text-title-lg text-on-surface">${formatMoney(s.cost)}</div>
        <span class="font-body-sm text-body-sm text-on-surface-variant">${s.cycle}</span>
    </div>
</div>
                `).join('') || '<p class="font-body-sm text-on-surface-variant p-4">No upcoming renewals.</p>';
            }
        };

        const renderSubscriptions = (filter = 'All', searchQuery = '') => {
            const list = document.getElementById('subscriptions-list-container');
            let filtered = subs.filter(s => filter === 'All' || s.category === filter);
            if (searchQuery) filtered = filtered.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

            list.innerHTML = filtered.map((s, index) => {
                const isRedundant = getOverlaps().overlaps.find(o => o.category === s.category && o.items[0].id !== s.id);
                return `<tr class="data-table-row">
                    <td>
                        <div class="sub-item">
                            <div class="sub-icon">
                                <span class="material-symbols-outlined text-primary">category</span>
                            </div>
                            <div class="sub-details">
                                <span class="sub-name">${s.name}</span>
                                <div class="sub-tags">
                                    <span class="tag tag--neutral">${s.category}</span>
                                    ${isRedundant ? `<span class="tag tag--error"><span class="material-symbols-outlined tag-icon">warning</span> Redundant</span>` : ''}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td>${s.cycle}</td>
                    <td>${s.date}</td>
                    <td class="text-right font-mono text-on-surface">${formatMoney(normalizeCost(s.cost, s.cycle))}</td>
                    <td class="text-center">
                        <div class="action-btns">
                            <button class="icon-action-btn icon-action-btn--delete" onclick="window.deleteSub('${s.id}')"><span class="material-symbols-outlined">delete</span></button>
                        </div>
                    </td>
                </tr>`;
            }).join('') || `<tr><td colspan="5" class="text-center font-body text-on-surface-variant p-4">${filter !== 'All' || searchQuery ? 'No subscriptions match the current filter.' : 'No subscriptions added yet.'}</td></tr>`;

            // Build dynamic filters
            const cats = ['All', ...new Set(subs.map(s => s.category))];
            const filterContainer = document.getElementById('sub-filters');
            if (filterContainer) {
                filterContainer.innerHTML = cats.map(c => `
                    <button class="pill ${filter === c ? 'active' : ''}" onclick="window.filterSubs('${c}')">${c}</button>
                `).join('');
            }
        };

        const renderOverlaps = () => {
            const { overlaps, totalLeak } = getOverlaps();
            document.getElementById('stat-total-leak').textContent = formatMoney(totalLeak * 12);
            document.getElementById('stat-active-groups').textContent = overlaps.length;
            document.getElementById('stat-savings-target').textContent = formatMoney(totalLeak * 12 * 0.8); // 80% goal

            document.getElementById('overlaps-list-container').innerHTML = overlaps.map(o => `
                <div class="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm">
                    <div class="bg-surface-container-low p-4 border-b border-outline-variant flex justify-between items-center flex-wrap gap-4">
                        <div class="flex items-center gap-3">
                            <div class="bg-surface-variant text-primary p-2 rounded-full">
                                <span class="material-symbols-outlined">design_services</span>
                            </div>
                            <div>
                                <h2 class="font-headline-md text-headline-md text-on-surface">${o.category}</h2>
                                <p class="font-body-sm text-body-sm text-on-surface-variant">${o.items.length} active subscriptions</p>
                            </div>
                        </div>
                        <div class="flex gap-6 text-right">
                            <div>
                                <p class="font-label-caps text-label-caps text-on-surface-variant">Combined Monthly</p>
                                <p class="font-data-mono text-data-mono text-on-surface">${formatMoney(o.items.reduce((s, i) => s + normalizeCost(i.cost, i.cycle), 0))}</p>
                            </div>
                            <div class="bg-error-10 px-3 py-1 rounded flex flex-col justify-center border border-error-20">
                                <p class="font-label-caps text-label-caps text-error">Projected Leak</p>
                                <p class="font-data-mono text-data-mono text-error font-bold">${formatMoney(o.leak * 12)}/yr</p>
                            </div>
                        </div>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-surface border-b border-outline-variant text-on-surface-variant">
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold">Service</th>
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold">Billing Cycle</th>
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold">Next Renewal</th>
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold text-right">Monthly Eq. Cost</th>
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold text-center">Status Recommendation</th>
                                    <th class="py-3 px-4 font-label-caps text-label-caps font-semibold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-outline-variant">
                                ${o.items.map((item, idx) => `
                                    <tr class="transition-colors ${idx !== 0 ? 'bg-error-5 hover:bg-error-10' : 'hover-bg-surface-container-lowest'}">
                                        <td class="py-3 px-4">
                                            <div class="flex items-center gap-2">
                                                <div class="w-6 h-6 rounded bg-surface-variant flex items-center justify-center font-display text-xs font-bold ${idx !== 0 ? 'text-error' : 'text-primary'}">${item.name.charAt(0)}</div>
                                                <span class="font-body-sm text-body-sm font-semibold">${item.name}</span>
                                            </div>
                                        </td>
                                        <td class="py-3 px-4 font-body-sm text-body-sm">${item.cycle}</td>
                                        <td class="py-3 px-4 font-body-sm text-body-sm">${item.date}</td>
                                        <td class="py-3 px-4 font-data-mono text-data-mono text-right">${formatMoney(normalizeCost(item.cost, item.cycle))}</td>
                                        <td class="py-3 px-4 text-center">
                                            ${idx === 0 ? '<span class="inline-flex items-center gap-1 bg-secondary-10 text-secondary border border-secondary-20 px-2 py-1 rounded text-xs font-semibold"><span class="material-symbols-outlined text-14px">check_circle</span> Keep</span>' : '<span class="inline-flex items-center gap-1 bg-error-10 text-error border border-error-20 px-2 py-1 rounded text-xs font-semibold"><span class="material-symbols-outlined text-14px">warning</span> Redundant</span>'}
                                        </td>
                                        <td class="py-3 px-4 text-center">
                                            <button class="text-on-surface-variant hover-text-primary transition-colors" onclick="window.deleteSub('${item.id}')">
                                                <span class="material-symbols-outlined text-18px">delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `).join('') || '<div class="p-4 text-center font-body text-on-surface-variant">No overlaps yet.</div>';
        };

        // Reports breakdown generated using the Express API analysis endpoint
        const renderReports = () => {
            const categories = (analysis && analysis.byCategory) ? analysis.byCategory : [];
            const { overlaps } = getOverlaps();
            const overlapCats = overlaps.map(o => o.category);

            document.getElementById('reports-table-body').innerHTML = categories.map(c => `
                <tr class="data-table-row">
                    <td class="py-4 px-4 font-medium">${c.category}</td>
                    <td class="py-4 px-4 text-center font-mono">${c.count}</td>
                    <td class="py-4 px-4 text-right font-mono">${formatMoney(c.monthly)}</td>
                    <td class="py-4 px-4 text-right font-mono text-on-surface-variant">${formatMoney(c.annual)}</td>
                    <td class="py-4 px-4 text-center">
                        ${overlapCats.includes(c.category) ? '<span class="bg-error-container text-error font-label-caps px-2 py-1 rounded">Overlap</span>' : '<span class="bg-secondary-bg text-secondary font-label-caps px-2 py-1 rounded">Healthy</span>'}
                    </td>
                </tr>
            `).join('');

            const total = getMonthlyTotal();
            document.getElementById('reports-monthly-total').textContent = formatMoney(total);
            document.getElementById('reports-annual-total').textContent = formatMoney(total * 12);
        };

        const renderBudget = () => {
            const total = getMonthlyTotal();
            const pct = Math.min((total / budget) * 100, 100);
            
            document.getElementById('budget-stat-current').textContent = formatMoney(total);
            document.getElementById('budget-stat-goal').textContent = formatMoney(budget);
            document.getElementById('budget-stat-remaining').textContent = formatMoney(Math.max(budget - total, 0));
            
            document.getElementById('budget-utilization-pct').textContent = pct.toFixed(1) + '%';
            document.getElementById('budget-progress-track').style.width = pct + '%';
            document.getElementById('budget-progress-track').style.backgroundColor = pct > 90 ? 'var(--error)' : 'var(--primary)';
            
            const budgetInput = document.getElementById('budget-input');
            if (budgetInput && document.activeElement !== budgetInput) {
                const rate = currencyRates[currentCurrency] || 1;
                budgetInput.value = (budget * rate).toFixed(2);
            }
            
            const cats = {};
            subs.forEach(s => {
                const norm = normalizeCost(s.cost, s.cycle);
                cats[s.category] = (cats[s.category] || 0) + norm;
            });

            document.getElementById('budget-category-list').innerHTML = Object.keys(cats).sort((a,b) => cats[b]-cats[a]).map(c => {
                const catPct = (cats[c] / budget) * 100;
                return `
                <div class="grid-12-cols gap-4 p-4 data-table-row items-center">
                    <div class="col-span-3 font-body font-medium">${c}</div>
                    <div class="col-span-6 flex items-center gap-4">
                        <div class="flex-grow h-2 bg-surface-container rounded-full overflow-hidden">
                            <div class="h-full bg-primary" style="width: ${Math.min(catPct, 100)}%;"></div>
                        </div>
                        <span class="font-label-caps text-on-surface-variant w-10 text-right">${catPct.toFixed(1)}%</span>
                    </div>
                    <div class="col-span-3 font-mono text-right">${formatMoney(cats[c])}</div>
                </div>
            `}).join('');
        };

        const renderCalendar = () => {
            const today = new Date();
            const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
            document.getElementById('cal-month-label').textContent = today.toLocaleString('default', { month: 'long', year: 'numeric' });
            
            const grid = document.getElementById('calendar-grid');
            let html = '';
            for (let i = 1; i <= daysInMonth; i++) {
                const daySubs = subs.filter(s => parseInt(s.date.split('-')[2]) === i);
                const isToday = today.getDate() === i;
                html += `
                    <div class="bg-surface-container-lowest min-h-[100px] p-2 ${isToday ? 'bg-surface-variant' : ''}">
                        <span class="font-body font-medium ${isToday ? 'text-primary' : 'text-on-surface'}">${i} ${isToday ? '(Today)' : ''}</span>
                        ${daySubs.map(s => `<div class="mt-1 bg-primary text-on-primary rounded px-1 py-0.5 text-xs font-medium truncate">${s.name}</div>`).join('')}
                    </div>
                `;
            }
            grid.innerHTML = html;

            const upcoming = subs.map(s => {
                const date = new Date(today.getFullYear(), today.getMonth(), parseInt(s.date.split('-')[2]));
                if (date < today) date.setMonth(date.getMonth() + 1);
                const diff = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
                return { ...s, diff };
            }).sort((a, b) => a.diff - b.diff).slice(0, 5);

            document.getElementById('upcoming-renewals-list').innerHTML = upcoming.map(s => `
                <div class="flex-between p-2 border-b border-outline-variant">
                    <div>
                        <h3 class="font-body font-medium">${s.name}</h3>
                        <p class="font-label-caps ${s.diff <= 3 ? 'text-error' : 'text-on-surface-variant'}">${s.diff === 0 ? 'Today' : 'In ' + s.diff + ' days'}</p>
                    </div>
                    <p class="font-mono font-medium">${formatMoney(s.cost)}</p>
                </div>
            `).join('');
        };

        // Window exposed methods for inline listeners
        let currentFilter = 'All';

        // Helper to get the current search query from whichever search input exists
        const getSearchQuery = () => {
            const el = document.getElementById('sub-search') || document.querySelector('.form-input--search');
            return el ? el.value : '';
        };

        window.filterSubs = (cat) => { currentFilter = cat; renderSubscriptions(cat, getSearchQuery()); };
        window.reloadDashboardData = async () => {
            subs = await fetchSubscriptions();
            analysis = await fetchAnalysis();
            renderDashboard();
        };

        window.deleteSub = async (id) => {
            const sub = subs.find(s => s.id === id);
            if (!sub) return;
            if (confirm(`Are you sure you want to delete ${sub.name}?`)) {
                const res = await apiRequest("/subscriptions/" + id, "DELETE");
                if (res.ok) {
                    subs = subs.filter(s => s.id !== id);
                    analysis = await fetchAnalysis();
                    renderDashboard();
                } else {
                    alert(res.data && res.data.message ? res.data.message : "Failed to delete subscription");
                }
            }
        };

        const subSearch = document.getElementById('sub-search') || document.querySelector('.form-input--search');
        if (subSearch) subSearch.addEventListener('input', (e) => renderSubscriptions(currentFilter, e.target.value));

        // Wire up the static .filter-chips .chip buttons (All / Video / Music)
        const filterChips = document.querySelectorAll('.filter-chips .chip');
        if (filterChips.length > 0) {
            filterChips.forEach(chip => {
                chip.addEventListener('click', () => {
                    // Map button label to the stored category value
                    const label = chip.textContent.trim();
                    const categoryMap = { 'All': 'All', 'Video': 'Video', 'Music': 'Music' };
                    const filterValue = categoryMap[label] || label;

                    currentFilter = filterValue;

                    // Update active chip styling
                    filterChips.forEach(c => c.classList.remove('chip--active'));
                    chip.classList.add('chip--active');

                    renderSubscriptions(currentFilter, getSearchQuery());
                });
            });
        }
        const currSel = document.getElementById('currency-select') || document.getElementById('currency-selector');
        const costSymbolEl = document.getElementById('cost-currency-symbol');
        const budgetSymbolEl = document.getElementById('budget-popover-symbol');
        const budgetInputSymbolEl = document.getElementById('budget-input-symbol');

        if (costSymbolEl) costSymbolEl.textContent = currencySymbols[currentCurrency];
        if (budgetSymbolEl) budgetSymbolEl.textContent = currencySymbols[currentCurrency];
        if (budgetInputSymbolEl) budgetInputSymbolEl.textContent = currencySymbols[currentCurrency];

        if (currSel) {
            currSel.value = currentCurrency;
            currSel.addEventListener('change', (e) => {
                currentCurrency = e.target.value;
                localStorage.setItem('essara_currency', currentCurrency);
                if (costSymbolEl) costSymbolEl.textContent = currencySymbols[currentCurrency];
                if (budgetSymbolEl) budgetSymbolEl.textContent = currencySymbols[currentCurrency];
                if (budgetInputSymbolEl) budgetInputSymbolEl.textContent = currencySymbols[currentCurrency];
                renderDashboard();
            });
        }

        const budgetCard = document.getElementById('budget-status-card');
        const budgetPopover = document.getElementById('budget-popover');
        if (budgetCard && budgetPopover) {
            const input = document.getElementById('budget-popover-input');
            const saveBtn = document.getElementById('budget-popover-save');

            budgetCard.addEventListener('click', (e) => {
                // If clicking inside the popover itself (like input/save), do nothing
                if (budgetPopover.contains(e.target)) return;

                const isHidden = budgetPopover.style.display === 'none';
                if (isHidden) {
                    budgetPopover.style.display = 'block';
                    const rate = currencyRates[currentCurrency] || 1;
                    input.value = budget !== null ? (budget * rate).toFixed(2) : '';
                } else {
                    budgetPopover.style.display = 'none';
                }
            });

            saveBtn.addEventListener('click', () => {
                const rawVal = parseFloat(input.value);
                if (!isNaN(rawVal) && rawVal >= 0) {
                    const rate = currencyRates[currentCurrency] || 1;
                    budget = rawVal / rate;
                    saveBudget();
                    renderDashboard();
                }
                budgetPopover.style.display = 'none';
            });

            document.addEventListener('click', (e) => {
                if (!budgetCard.contains(e.target) && budgetPopover.style.display === 'block') {
                    budgetPopover.style.display = 'none';
                }
            });
        }

        const logoutBtnEl = document.getElementById('logout-btn');
        if (logoutBtnEl) logoutBtnEl.addEventListener('click', () => {
            localStorage.removeItem('essara_token');
            localStorage.removeItem('essara_session');
            window.location.href = '../login/login.html';
        });

        // Add Sub Form & Modal Flow
        const subMethod = document.getElementById('sub-method');
        if (subMethod) {
            const cardContainer = document.getElementById('card-digits-container');
            const cardInput = document.getElementById('sub-last4');
            subMethod.addEventListener('change', (e) => {
                if (e.target.value === 'cc' || e.target.value === 'dc') { cardContainer.classList.remove('hidden'); cardInput.required = true; }
                else { cardContainer.classList.add('hidden'); cardInput.required = false; }
            });

            const payModal = document.getElementById('payment-modal');
            const form = document.getElementById('subscription-form');
            let tempSubData = null;

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const rawCost = document.getElementById('sub-cost').value;
                const rate = currencyRates[currentCurrency] || 1;
                const baseCost = parseFloat(rawCost) / rate;

                tempSubData = {
                    id: Date.now().toString(),
                    name: document.getElementById('sub-name').value,
                    category: document.getElementById('sub-category').value,
                    cost: baseCost,
                    cycle: document.getElementById('sub-cycle').value,
                    date: document.getElementById('sub-date').value,
                    method: document.getElementById('sub-method').value,
                    last4: document.getElementById('sub-last4').value
                };
                document.getElementById('step-pin').classList.remove('hidden');
                document.getElementById('step-processing').classList.add('hidden');
                document.getElementById('step-success').classList.add('hidden');
                payModal.classList.remove('hidden');
            });

            document.getElementById('close-payment-modal').addEventListener('click', () => payModal.classList.add('hidden'));
            document.getElementById('submit-pin').addEventListener('click', async () => {
                document.getElementById('step-pin').classList.add('hidden');
                document.getElementById('step-processing').classList.remove('hidden');

                const payload = {
                    name: tempSubData.name,
                    category: tempSubData.category,
                    cost: tempSubData.cost,
                    cycle: tempSubData.cycle
                };
                if (tempSubData.date) payload.renewalDate = tempSubData.date;
                if (tempSubData.method) payload.paymentMethod = tempSubData.method;
                if ((tempSubData.method === 'cc' || tempSubData.method === 'dc') && tempSubData.last4) {
                    payload.cardDigits = tempSubData.last4;
                }

                const res = await apiRequest('/subscriptions', 'POST', payload);
                if (res.ok) {
                    document.getElementById('step-processing').classList.add('hidden');
                    document.getElementById('step-success').classList.remove('hidden');
                    subs.push(mapSubscription(res.data.subscription));
                    analysis = await fetchAnalysis();
                    renderDashboard();
                    setTimeout(() => { payModal.classList.add('hidden'); form.reset(); }, 1500);
                } else {
                    document.getElementById('step-processing').classList.add('hidden');
                    document.getElementById('step-pin').classList.remove('hidden');
                    alert(res.data && res.data.message ? res.data.message : 'Failed to add subscription');
                }
            });
        }

        const budgetSaveBtn = document.getElementById('budget-save-btn');
        if (budgetSaveBtn) {
            budgetSaveBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const rawBudget = parseFloat(document.getElementById('budget-input').value.replace(/,/g, ''));
                if (!isNaN(rawBudget)) {
                    const rate = currencyRates[currentCurrency] || 1;
                    budget = rawBudget / rate;
                    saveBudget();
                    renderDashboard();
                }
            });
        }
        
        const presetBtns = document.querySelectorAll('.preset-btn');
        presetBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const val = e.target.closest('.preset-btn').getAttribute('data-preset');
                if (val !== 'custom') {
                    const budgetInput = document.getElementById('budget-input');
                    if (budgetInput) {
                        budgetInput.value = parseFloat(val).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
                        presetBtns.forEach(b => {
                            b.classList.remove('bg-primary', 'text-on-primary');
                            if (!b.classList.contains('bg-surface-container-high')) {
                                b.classList.add('bg-surface-container', 'text-on-surface');
                            }
                        });
                        e.target.closest('.preset-btn').classList.remove('bg-surface-container', 'bg-surface-container-high', 'text-on-surface');
                        e.target.closest('.preset-btn').classList.add('bg-primary', 'text-on-primary');
                    }
                }
            });
        });

        // Expose shared formatMoney for external pages (like Calendar, Budget)
        window.formatMoney = formatMoney;
        window.getCurrencyRate = () => currencyRates[currentCurrency];

        renderDashboard();
    }
});
