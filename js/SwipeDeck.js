export class SwipeDeck {
    constructor(container, onSwipe) {
        this.container = container;
        this.onSwipe = onSwipe; // Callback (direction, card)
        this.cards = [];

        // Physics constants
        this.threshold = 100; // px to trigger swipe
    }

    addCard(element) {
        this.cards.push(element);
        this.container.appendChild(element);
        this.initCardSupport(element);
    }

    initCardSupport(card) {
        // Position cards
        // Only the top card needs listeners
        this.updateCardStyles();

        // If it's the top card, add listeners
        if (card === this.cards[this.cards.length - 1]) {
            this.addListeners(card);
        }
    }

    updateCardStyles() {
        this.cards.forEach((card, index) => {
            const reverseIndex = this.cards.length - 1 - index;
            card.style.zIndex = index;

            // Stack effect
            if (reverseIndex > 0) {
                const scale = 1 - (reverseIndex * 0.05);
                const translateY = reverseIndex * 15; // px down
                card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                card.style.opacity = index < this.cards.length - 3 ? 0 : 1; // Fade out deep cards
            } else {
                card.style.transform = `scale(1) translateY(0)`;
                card.style.opacity = 1;
            }
        });
    }

    addListeners(card) {
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;

        const onStart = (e) => {
            isDragging = true;
            startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
            card.style.transition = 'none';
        };

        const onMove = (e) => {
            if (!isDragging) return;
            const x = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            const y = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;

            currentX = x - startX;
            currentY = y - startY;

            // Rotation based on X
            const rotation = currentX * 0.1;
            card.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotation}deg)`;

            // Opacity of indicators
            const likeOpacity = currentX > 0 ? currentX / this.threshold : 0;
            const nopeOpacity = currentX < 0 ? -currentX / this.threshold : 0;

            card.querySelector('.status-like').style.opacity = Math.min(likeOpacity, 1);
            card.querySelector('.status-nope').style.opacity = Math.min(nopeOpacity, 1);
        };

        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            card.style.transition = 'transform 0.3s ease';

            if (Math.abs(currentX) > this.threshold) {
                // Swipe triggered
                const direction = currentX > 0 ? 'right' : 'left';
                this.handleSwipe(card, direction);
            } else {
                // Return to center
                card.style.transform = 'translate(0, 0) rotate(0)';
                card.querySelector('.status-like').style.opacity = 0;
                card.querySelector('.status-nope').style.opacity = 0;
            }
        };

        // Touch events
        card.addEventListener('touchstart', onStart);
        document.addEventListener('touchmove', onMove);
        document.addEventListener('touchend', onEnd);

        // Mouse events
        card.addEventListener('mousedown', onStart);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);

        // Save listeners to remove later if needed (simplified here)
    }

    handleSwipe(card, direction) {
        // Fly out
        const flyX = direction === 'right' ? window.innerWidth : -window.innerWidth;
        card.style.transform = `translate(${flyX}px, 100px) rotate(${direction === 'right' ? 45 : -45}deg)`;

        // Logical cleanup
        this.cards.pop(); // Remove from array
        setTimeout(() => {
            card.remove(); // Remove from DOM
            this.updateListeners(); // Attach listeners to new top card
        }, 300);

        this.onSwipe(direction, card.dataset.id);
    }

    // For manual button clicking
    swipeTopCard(direction) {
        if (this.cards.length === 0) return;
        const card = this.cards[this.cards.length - 1];
        this.handleSwipe(card, direction);
    }

    updateListeners() {
        if (this.cards.length > 0) {
            const topCard = this.cards[this.cards.length - 1];
            // Re-add card styles and attach listeners to the new top
            this.updateCardStyles();
            this.addListeners(topCard);
        }
    }
}
