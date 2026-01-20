export const UserService = {
    KEY_USER: 'jobswipe_user',
    KEY_APPLIED: 'jobswipe_applied',

    // --- Profile Management ---
    getUser() {
        const data = localStorage.getItem(this.KEY_USER);
        return data ? JSON.parse(data) : null;
    },

    saveUser(user) {
        localStorage.setItem(this.KEY_USER, JSON.stringify(user));
    },

    isVerified() {
        const user = this.getUser();
        return user && user.verified;
    },

    // --- Applications ---
    getAppliedJobs() {
        const data = localStorage.getItem(this.KEY_APPLIED);
        return data ? JSON.parse(data) : [];
    },

    addApplication(jobId) {
        const applied = this.getAppliedJobs();
        if (!applied.find(a => a.jobId === jobId)) {
            applied.push({ jobId, date: new Date().toISOString() });
            localStorage.setItem(this.KEY_APPLIED, JSON.stringify(applied));
        }
    },

    // --- Smart Match Logic ---
    calculateMatch(job) {
        const user = this.getUser();
        if (!user || !user.skills) return 85 + Math.floor(Math.random() * 10); // Default high match for demo

        const userSkills = user.skills.split(',').map(s => s.trim().toLowerCase());
        const jobTags = job.tags.map(t => t.toLowerCase());

        let matches = 0;
        jobTags.forEach(tag => {
            if (userSkills.some(skill => tag.includes(skill) || skill.includes(tag))) {
                matches++;
            }
        });

        // Base 60%, + 15% per skill match, cap at 99%
        let score = 60 + (matches * 15);
        return Math.min(score, 99);
    }
};
