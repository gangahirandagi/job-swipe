import { UserService } from '../user.js';

export const ProfileView = {
    render(container) {
        const user = UserService.getUser() || {};

        container.innerHTML = `
             <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" id="p-name" class="form-input" value="${user.name || ''}">
            </div>
            <div class="form-group">
                <label class="form-label">Current Role</label>
                <input type="text" id="p-title" class="form-input" value="${user.title || ''}">
            </div>
            <div class="form-group">
                <label class="form-label">Experience (Years)</label>
                <input type="number" id="p-exp" class="form-input" value="${user.experience || ''}">
            </div>
            <div class="form-group">
                <label class="form-label">Skills</label>
                <textarea id="p-skills" class="form-textarea">${user.skills || ''}</textarea>
            </div>
            <div class="form-group">
                <label class="form-label">CV / Resume</label>
                <div style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; display: flex; align-items: center; justify-content: space-between;">
                    <span>${user.cv || 'No CV uploaded'}</span>
                    <button class="text-btn" style="font-size:0.8rem;">Update</button>
                </div>
            </div>
            
            <button id="logout-btn" class="secondary-btn" style="width:100%; border-color: #ff4b2b; color: #ff4b2b;">Log Out</button>
        `;

        document.getElementById('save-profile-btn').onclick = () => {
            const updated = {
                ...user,
                name: document.getElementById('p-name').value,
                title: document.getElementById('p-title').value,
                experience: document.getElementById('p-exp').value,
                skills: document.getElementById('p-skills').value
            };
            UserService.saveUser(updated);
            alert('Profile Saved!');
        };

        document.getElementById('logout-btn').onclick = () => {
            if (confirm('Are you sure?')) {
                localStorage.removeItem(UserService.KEY_USER);
                window.location.reload();
            }
        };
    }
};
