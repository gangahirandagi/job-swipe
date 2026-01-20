import { UserService } from '../user.js';
import { mockJobs } from '../data.js';

export const AppliedView = {
    render(container) {
        const applied = UserService.getAppliedJobs(); // [{ jobId, date }]

        if (applied.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; margin-top: 100px; color: var(--text-muted);">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin-bottom:20px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    <p>No applications yet.</p>
                    <p style="font-size:0.8rem; margin-top:8px;">Start swiping right!</p>
                </div>
            `;
            return;
        }

        const list = document.createElement('div');

        // Reverse to show newest first
        [...applied].reverse().forEach(app => {
            const job = mockJobs.find(j => j.id == app.jobId);
            if (!job) return;

            const date = new Date(app.date).toLocaleDateString();

            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <img src="${job.logo}" class="list-img" alt="${job.company}">
                <div class="list-content">
                    <div class="list-title">${job.title}</div>
                    <div class="list-sub">${job.company} • Applied on ${date}</div>
                </div>
                <div style="color: #4cd964;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
            `;
            list.appendChild(item);
        });

        container.innerHTML = '';
        container.appendChild(list);
    }
};
