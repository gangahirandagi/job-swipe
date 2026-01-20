import { UserService } from './user.js';
import { App } from './app.js'; // Cyclic dep risk? We will inject dependencies or use events.

export class Router {
    constructor(routes) {
        // routes: { 'home': callback, 'applied': callback ... }
        this.routes = routes;
        this.currentView = null;
        this.navItems = document.querySelectorAll('.nav-item');

        this.init();
    }

    init() {
        // Bottom Nav Listeners
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                const target = item.dataset.target;
                this.navigate(target);
            });
        });

        // Initial Route
        if (UserService.isVerified()) {
            this.navigate('home');
        } else {
            this.navigate('onboarding');
        }
    }

    navigate(viewName) {
        console.log(`Navigating to ${viewName}`);

        // 1. Hide all views
        document.querySelectorAll('.view').forEach(el => el.style.display = 'none');

        // 2. Show target view
        const targetView = document.getElementById(`view-${viewName}`);
        if (targetView) targetView.style.display = 'flex';

        // 3. Update Bottom Nav UI
        this.navItems.forEach(item => {
            if (item.dataset.target === viewName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // 4. Handle Navigation Visibility (Hide nav on Onboarding)
        const bottomNav = document.getElementById('bottom-nav');
        if (viewName === 'onboarding') {
            bottomNav.style.display = 'none';
        } else {
            bottomNav.style.display = 'flex';
        }

        // 5. Trigger Callback
        if (this.routes[viewName]) {
            this.routes[viewName]();
        }

        this.currentView = viewName;
    }
}
