import { mockJobs } from './data.js';
import { createJobCard } from './dom.js';
import { SwipeDeck } from './SwipeDeck.js';
import { Router } from './router.js';
import { UserService } from './user.js';
import { OnboardingView } from './views/onboarding.js';
import { ProfileView } from './views/profile.js';
import { AppliedView } from './views/applied.js';

class App {
    constructor() {
        this.container = document.getElementById('card-container');
        this.emptyState = document.querySelector('.empty-state');

        // Init Router with routes
        this.router = new Router({
            'home': () => this.initDeck(), // Re-check deck if needed
            'applied': () => AppliedView.render(document.getElementById('applied-list')),
            'profile': () => ProfileView.render(document.getElementById('profile-form-container')),
            'onboarding': () => OnboardingView.render(
                document.getElementById('view-onboarding'),
                () => this.router.navigate('home') // On Complete
            )
        });

        this.bindEvents();
    }

    initDeck() {
        // If deck already exists and has cards, do nothing?
        // Or re-sort based on new profile skills?
        // For simplicity, let's clear and reload if empty, or just init once.
        if (this.deck) return; // Already initialized

        this.deck = new SwipeDeck(this.container, this.handleSwipe.bind(this));

        // Load jobs
        // 1. Filter out already applied jobs? Yes.
        const appliedIds = UserService.getAppliedJobs().map(a => a.jobId);
        let availableJobs = mockJobs.filter(j => !appliedIds.includes(j.id));

        // 2. Sort by Smart Match
        availableJobs = availableJobs.map(job => {
            return { ...job, matchScore: UserService.calculateMatch(job) };
        }).sort((a, b) => a.matchScore - b.matchScore); // Lowest first, so highest is at end (Top)

        if (availableJobs.length === 0) {
            this.emptyState.style.display = 'block';
            return;
        }

        // Add to deck
        availableJobs.forEach(job => {
            const cardEl = createJobCard(job, job.matchScore);
            this.deck.addCard(cardEl);
        });
    }

    bindEvents() {
        document.getElementById('pass-btn').addEventListener('click', () => {
            if (this.deck) this.deck.swipeTopCard('left');
        });

        document.getElementById('apply-btn').addEventListener('click', () => {
            if (this.deck) this.deck.swipeTopCard('right');
        });

        document.getElementById('super-btn').addEventListener('click', () => {
            if (this.deck) this.deck.swipeTopCard('right');
        });

        document.getElementById('reset-btn').addEventListener('click', () => {
            localStorage.removeItem(UserService.KEY_APPLIED);
            window.location.reload();
        });
    }

    handleSwipe(direction, id) {
        console.log(`Swiped ${direction} on job ${id}`);

        if (direction === 'right') {
            const job = mockJobs.find(j => j.id == id);
            if (job && job.applyUrl) {
                window.open(job.applyUrl, '_blank');
            }
            UserService.addApplication(id);
        }

        // Check empty
        if (this.deck.cards.length === 0) {
            this.emptyState.style.display = 'block';
        }
    }
}

// Start App
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
