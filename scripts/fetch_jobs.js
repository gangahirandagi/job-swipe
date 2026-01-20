const fs = require('fs');
const https = require('https');
const path = require('path');

const COMPANY = 'linear';
const URL = `https://api.lever.co/v0/postings/${COMPANY}?mode=json`;
const OUTPUT_FILE = path.join(__dirname, '../js/data.js');

console.log(`Fetching jobs for ${COMPANY}...`);

https.get(URL, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        try {
            const jobs = JSON.parse(data);
            const transformed = jobs.map(job => ({
                id: job.id,
                title: job.text,
                company: 'Linear', // Lever API doesn't always have company name in root, but we know it
                location: job.categories.location || 'Remote',
                salary: '$120k - $200k', // Placeholder as public APIs often hide this
                tags: [job.categories.team, job.categories.commitment].filter(Boolean),
                logo: 'https://linear.app/cdn-cgi/image/width=192,f=auto/static/favicon/android-chrome-512x512.png',
                image: generateGradient(), // Visual flair
                description: job.descriptionPlain || job.hostedUrl,
                applyUrl: job.hostedUrl
            }));

            const fileContent = `export const mockJobs = ${JSON.stringify(transformed, null, 4)};`;

            fs.writeFileSync(OUTPUT_FILE, fileContent);
            console.log(`Successfully saved ${transformed.length} jobs to ${OUTPUT_FILE}`);
        } catch (e) {
            console.error('Error parsing JSON:', e);
        }
    });
}).on('error', (err) => {
    console.error('Error fetching data:', err);
});

function generateGradient() {
    const hue1 = Math.floor(Math.random() * 360);
    const hue2 = (hue1 + 40) % 360;
    // We can't generate a CSS gradient string for an image URL easily without a service or SVG data URI.
    // Let's use a placeholder image service with distinct IDs to keep it persistent-looking.
    // Or we can just return a constant for now, or a simple placeholder.
    return `https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80`;
}
