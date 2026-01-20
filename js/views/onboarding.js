import { createElement } from '../dom.js';
import { UserService } from '../user.js';

export const OnboardingView = {
    render(container, onComplete) {
        container.innerHTML = ''; // basic cleanup

        let step = 1;
        const data = {};

        const renderStep1 = () => {
            container.innerHTML = `
                <div style="padding: 40px 20px; text-align: center;">
                    <h1 style="margin-bottom: 20px; font-size: 2rem;">Welcome to<br><span style="color:#FF6B6B">JobSwipe</span></h1>
                    <p style="color:var(--text-muted); margin-bottom: 40px;">Find your dream job with a swipe.</p>
                    
                    <div class="form-group" style="text-align: left;">
                        <label class="form-label">Email Address</label>
                        <input type="email" id="email-input" class="form-input" placeholder="you@example.com">
                    </div>
                    
                    <button id="next-btn" class="btn-primary">Verify Email</button>
                    <p style="margin-top:20px; font-size: 0.8rem; color:#666;">We will send a code to verify you.</p>
                </div>
            `;
            document.getElementById('next-btn').onclick = () => {
                const email = document.getElementById('email-input').value;
                if (email) {
                    data.email = email;
                    renderStep2();
                }
            };
        };

        const renderStep2 = () => {
            // OTP Mock
            container.innerHTML = `
                <div style="padding: 40px 20px; text-align: center;">
                    <h2 style="margin-bottom: 10px;">Verify it's you</h2>
                    <p style="color:var(--text-muted); margin-bottom: 30px;">Enter code sent to <b>${data.email}</b><br>(Hint: 0000)</p>
                    
                    <div class="form-group">
                        <input type="text" id="otp-input" class="form-input" style="text-align:center; letter-spacing: 5px; font-size: 1.5rem;" placeholder="0000" maxlength="4">
                    </div>
                    
                    <button id="verify-btn" class="btn-primary">Confirm</button>
                </div>
            `;
            document.getElementById('verify-btn').onclick = () => {
                const otp = document.getElementById('otp-input').value;
                if (otp === '0000') {
                    renderStep3();
                } else {
                    alert('Wrong code! Try 0000');
                }
            };
        };

        const renderStep3 = () => {
            // Profile Details
            container.innerHTML = `
                <div style="padding: 30px 20px;">
                    <h2 style="margin-bottom: 20px;">Create Profile</h2>
                    
                    <div class="form-group">
                        <label class="form-label">Full Name</label>
                        <input type="text" id="name-input" class="form-input" placeholder="John Doe">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Current Role</label>
                        <input type="text" id="role-input" class="form-input" placeholder="Frontend Developer">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Experience (Years)</label>
                        <input type="number" id="exp-input" class="form-input" placeholder="3">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Skills (Comma separated)</label>
                        <input type="text" id="skills-input" class="form-input" placeholder="React, Node, Python">
                    </div>

                    <button id="save-profile-btn" class="btn-primary">Next</button>
                </div>
            `;
            document.getElementById('save-profile-btn').onclick = () => {
                data.name = document.getElementById('name-input').value;
                data.title = document.getElementById('role-input').value;
                data.experience = document.getElementById('exp-input').value;
                data.skills = document.getElementById('skills-input').value;

                if (data.name && data.title) {
                    renderStep4();
                }
            };
        };

        const renderStep4 = () => {
            // CV Upload
            container.innerHTML = `
                <div style="padding: 40px 20px; text-align: center;">
                    <h2 style="margin-bottom: 10px;">Upload CV</h2>
                    <p style="color:var(--text-muted); margin-bottom: 30px;">Recruiters want to see your resume.</p>
                    
                    <div style="border: 2px dashed #444; border-radius: 12px; padding: 40px; margin-bottom: 20px; background: rgba(255,255,255,0.02);">
                         <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                         <p style="color: #666; margin-top: 10px;">Tap to upload PDF</p>
                    </div>

                    <div class="form-group">
                        <input type="file" id="cv-input" class="form-input" style="display:none;">
                    </div>
                    
                    <button id="finish-btn" class="btn-primary">Finish Profile</button>
                    <button id="skip-btn" class="text-btn" style="margin-top:20px; color:white; font-weight:400; font-size:0.9rem;">Skip for now</button>
                </div>
            `;

            document.getElementById('finish-btn').onclick = finish;
            document.getElementById('skip-btn').onclick = finish;
        };

        const finish = () => {
            // Save everything
            data.verified = true;
            data.cv = "mock_resume.pdf";
            UserService.saveUser(data);
            onComplete();
        };

        renderStep1();
    }
};
