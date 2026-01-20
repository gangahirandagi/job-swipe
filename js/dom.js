export function createElement(tag, className, innerHTML = '') {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
}

export function createJobCard(job, matchScore = 95) {
    const card = createElement('div', 'job-card');
    card.dataset.id = job.id;

    // HTML structure matching our CSS
    card.innerHTML = `
        <div class="card-image" style="background-image: url('${job.image}')">
            <div class="status-indicator status-like">LIKE</div>
            <div class="status-indicator status-nope">NOPE</div>
            <div class="company-logo"><img src="${job.logo}" alt="${job.company}" style="width:70%; height:70%; object-fit:contain;"></div>
        </div>
        <div class="card-content">
            <h2 class="job-title">${job.title}</h2>
            <div class="company-name">
                <span>${job.company}</span> • <span>${job.location}</span>
            </div>
            <div class="match-score" style="border-color:${matchScore > 80 ? '#4cd964' : '#FF8E53'}; color:${matchScore > 80 ? '#4cd964' : '#FF8E53'}">${matchScore}% Match</div>
            
            <div class="job-tags">
                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            
            <p class="job-desc">${job.description}</p>
            
            <div class="salary-chip" style="margin-top:auto; font-weight:600; color:#4cd964;">
                ${job.salary}
            </div>
        </div>
    `;

    return card;
}
