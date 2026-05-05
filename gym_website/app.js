// Mock Data based on SQL Schema
const membersData = [
    { id: 1, name: 'Ram Charan', gender: 'Male', phone: '9876543210', email: 'ramcharan@gmail.com', city: 'Hyderabad', join_date: '2026-01-05', status: 'Active', plan: 'Monthly Plan', end_date: '2026-02-04' },
    { id: 2, name: 'Sai Teja', gender: 'Male', phone: '9876543211', email: 'saiteja@gmail.com', city: 'Vijayawada', join_date: '2026-01-10', status: 'Active', plan: 'Quarterly Plan', end_date: '2026-04-09' },
    { id: 3, name: 'Priya Reddy', gender: 'Female', phone: '9876543212', email: 'priya@gmail.com', city: 'Guntur', join_date: '2026-01-15', status: 'Active', plan: 'Half-Yearly Plan', end_date: '2026-07-14' },
    { id: 4, name: 'Kiran Kumar', gender: 'Male', phone: '9876543213', email: 'kiran@gmail.com', city: 'Warangal', join_date: '2026-02-01', status: 'Expired', plan: 'Monthly Plan', end_date: '2026-03-03' },
    { id: 5, name: 'Anjali Sharma', gender: 'Female', phone: '9876543214', email: 'anjali@gmail.com', city: 'Nellore', join_date: '2026-02-10', status: 'Active', plan: 'Yearly Plan', end_date: '2027-02-09' },
    { id: 6, name: 'Rahul Verma', gender: 'Male', phone: '9876543215', email: 'rahul@gmail.com', city: 'Visakhapatnam', join_date: '2026-02-15', status: 'Inactive', plan: 'Quarterly Plan', end_date: '2026-05-14' },
    { id: 7, name: 'Sneha Patil', gender: 'Female', phone: '9876543216', email: 'sneha@gmail.com', city: 'Tirupati', join_date: '2026-03-01', status: 'Active', plan: 'Monthly Plan', end_date: '2026-03-31' },
    { id: 8, name: 'Arjun Rao', gender: 'Male', phone: '9876543217', email: 'arjun@gmail.com', city: 'Kurnool', join_date: '2026-03-05', status: 'Active', plan: 'Half-Yearly Plan', end_date: '2026-09-04' },
    { id: 9, name: 'Meena Das', gender: 'Female', phone: '9876543218', email: 'meena@gmail.com', city: 'Karimnagar', join_date: '2026-03-12', status: 'Expired', plan: 'Monthly Plan', end_date: '2026-04-11' },
    { id: 10, name: 'Vikas Singh', gender: 'Male', phone: '9876543219', email: 'vikas@gmail.com', city: 'Rajahmundry', join_date: '2026-03-20', status: 'Active', plan: 'Yearly Plan', end_date: '2027-03-19' }
];

const trainersData = [
    { id: 1, name: 'Ravi Kumar', specialty: 'Weight Training', phone: '9123456701', email: 'ravi@gym.com', salary: 25000 },
    { id: 2, name: 'Sneha Rani', specialty: 'Yoga', phone: '9123456702', email: 'sneha@gym.com', salary: 22000 },
    { id: 3, name: 'Arjun Dev', specialty: 'Cardio', phone: '9123456703', email: 'arjun@gym.com', salary: 24000 },
    { id: 4, name: 'Pooja Mehta', specialty: 'Zumba', phone: '9123456704', email: 'pooja@gym.com', salary: 21000 },
    { id: 5, name: 'Vivek Anand', specialty: 'CrossFit', phone: '9123456705', email: 'vivek@gym.com', salary: 26000 }
];

const plansData = [
    { id: 1, name: 'Monthly Plan', duration: 1, fee: 1000 },
    { id: 2, name: 'Quarterly Plan', duration: 3, fee: 2700 },
    { id: 3, name: 'Half-Yearly Plan', duration: 6, fee: 5000 },
    { id: 4, name: 'Yearly Plan', duration: 12, fee: 9000 }
];

const paymentsData = [
    { id: 1, member: 'Ram Charan', amount: 1000, date: '2026-01-05', method: 'UPI', status: 'Paid' },
    { id: 2, member: 'Sai Teja', amount: 2700, date: '2026-01-10', method: 'Cash', status: 'Paid' },
    { id: 3, member: 'Priya Reddy', amount: 5000, date: '2026-01-15', method: 'Card', status: 'Paid' },
    { id: 4, member: 'Kiran Kumar', amount: 1000, date: '2026-02-01', method: 'UPI', status: 'Paid' },
    { id: 5, member: 'Anjali Sharma', amount: 9000, date: '2026-02-10', method: 'NetBanking', status: 'Paid' },
    { id: 6, member: 'Rahul Verma', amount: 2700, date: '2026-02-15', method: 'Cash', status: 'Paid' },
    { id: 7, member: 'Sneha Patil', amount: 1000, date: '2026-03-01', method: 'UPI', status: 'Paid' },
    { id: 8, member: 'Arjun Rao', amount: 5000, date: '2026-03-05', method: 'Card', status: 'Paid' },
    { id: 9, member: 'Meena Das', amount: 1000, date: '2026-03-12', method: 'UPI', status: 'Paid' },
    { id: 10, member: 'Vikas Singh', amount: 9000, date: '2026-03-20', method: 'NetBanking', status: 'Paid' }
];

const attendanceData = [
    { id: 1, member: 'Ram Charan', date: '2026-04-20', checkIn: '06:30 AM', checkOut: '08:00 AM' },
    { id: 2, member: 'Sai Teja', date: '2026-04-20', checkIn: '07:00 AM', checkOut: '08:30 AM' },
    { id: 3, member: 'Anjali Sharma', date: '2026-04-20', checkIn: '05:30 PM', checkOut: '07:00 PM' },
    { id: 4, member: 'Arjun Rao', date: '2026-04-21', checkIn: '06:00 AM', checkOut: '07:30 AM' },
    { id: 5, member: 'Vikas Singh', date: '2026-04-21', checkIn: '07:15 AM', checkOut: '08:45 AM' },
    { id: 6, member: 'Priya Reddy', date: '2026-04-21', checkIn: '06:30 PM', checkOut: '08:00 PM' },
    { id: 7, member: 'Ram Charan', date: '2026-04-22', checkIn: '06:35 AM', checkOut: '08:05 AM' },
    { id: 8, member: 'Sai Teja', date: '2026-04-22', checkIn: '07:10 AM', checkOut: '08:40 AM' },
    { id: 9, member: 'Anjali Sharma', date: '2026-04-22', checkIn: '05:45 PM', checkOut: '07:15 PM' },
    { id: 10, member: 'Arjun Rao', date: '2026-04-23', checkIn: '06:15 AM', checkOut: '07:45 AM' }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    // Set Hero Image (Using the generated image from our assets folder or memory)
    const heroImg = document.getElementById('hero-img');
    heroImg.src = "assets/hero.png"; 
    heroImg.onerror = () => { heroImg.src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"; };

    // Render Initial Data
    renderActiveMembers();

    // Nav Switch Logic
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const view = item.getAttribute('data-view');
            switchView(view);
        });
    });
});

function renderActiveMembers() {
    const tableBody = document.getElementById('active-members-body');
    if (!tableBody) return;

    tableBody.innerHTML = membersData.filter(m => m.status === 'Active').map(member => `
        <tr>
            <td>#${member.id.toString().padStart(3, '0')}</td>
            <td style="font-weight: 600;">${member.name}</td>
            <td>${member.plan}</td>
            <td>${member.join_date}</td>
            <td>${member.end_date}</td>
            <td><span class="status-pill status-${member.status}">${member.status}</span></td>
        </tr>
    `).join('');
}

function switchView(view) {
    const contentArea = document.getElementById('content-area');
    const title = document.getElementById('view-title');
    const subtitle = document.getElementById('view-subtitle');

    // Simple transition effect
    contentArea.style.opacity = '0';
    
    setTimeout(() => {
        contentArea.innerHTML = '';
        contentArea.style.opacity = '1';

        switch(view) {
            case 'dashboard':
                title.innerText = 'Dashboard';
                subtitle.innerText = 'Welcome back, Administrator';
                contentArea.innerHTML = `
                    <div class="dashboard-view fade-in">
                        <div class="hero-banner">
                            <img src="assets/hero.png" alt="Gym Hero">
                            <div class="hero-content">
                                <h2>The Future of Fitness</h2>
                                <p>Manage your elite fitness community with precision and style.</p>
                            </div>
                        </div>
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-icon"><i class="fas fa-user-friends"></i></div>
                                    <span class="stat-change up">+12%</span>
                                </div>
                                <div class="stat-value">${membersData.length}</div>
                                <div class="stat-label">Total Members</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);"><i class="fas fa-check-circle"></i></div>
                                    <span class="stat-change up">+5.4%</span>
                                </div>
                                <div class="stat-value">${membersData.filter(m => m.status === 'Active').length}</div>
                                <div class="stat-label">Active Subscriptions</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-icon" style="background: rgba(251, 191, 36, 0.1); color: var(--gold-color);"><i class="fas fa-dollar-sign"></i></div>
                                    <span class="stat-change up">+8.2%</span>
                                </div>
                                <div class="stat-value">₹${paymentsData.reduce((acc, p) => acc + p.amount, 0).toLocaleString()}</div>
                                <div class="stat-label">Total Revenue</div>
                            </div>
                        </div>
                            </div>
                        </div>
                        <div class="stats-grid">
                            <div class="data-section" style="grid-column: span 2;">
                                <div class="section-header">
                                    <h2>Recent Activities</h2>
                                    <i class="fas fa-history" style="color: var(--text-secondary);"></i>
                                </div>
                                <div class="activity-list">
                                    <div class="activity-item">
                                        <div class="activity-icon"><i class="fas fa-plus"></i></div>
                                        <div class="activity-info">
                                            <p><strong>New Member</strong>: Mahesh Babu joined the Monthly Plan</p>
                                            <span>2 minutes ago</span>
                                        </div>
                                    </div>
                                    <div class="activity-item">
                                        <div class="activity-icon" style="color: var(--success);"><i class="fas fa-check"></i></div>
                                        <div class="activity-info">
                                            <p><strong>Attendance</strong>: Ram Charan checked in</p>
                                            <span>15 minutes ago</span>
                                        </div>
                                    </div>
                                    <div class="activity-item">
                                        <div class="activity-icon" style="color: var(--gold-color);"><i class="fas fa-wallet"></i></div>
                                        <div class="activity-info">
                                            <p><strong>Payment</strong>: Received ₹5,000 from Priya Reddy</p>
                                            <span>1 hour ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="data-section">
                                <div class="section-header">
                                    <h2>Gym Capacity</h2>
                                    <span class="status-pill status-Active">65% Full</span>
                                </div>
                                <div style="display: flex; flex-direction: column; gap: 15px; margin-top: 20px;">
                                    <div>
                                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px;">
                                            <span>Cardio Zone</span>
                                            <span>85%</span>
                                        </div>
                                        <div style="height: 6px; background: var(--surface-hover); border-radius: 10px; overflow: hidden;">
                                            <div style="width: 85%; height: 100%; background: var(--accent-color);"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px;">
                                            <span>Weight Area</span>
                                            <span>40%</span>
                                        </div>
                                        <div style="height: 6px; background: var(--surface-hover); border-radius: 10px; overflow: hidden;">
                                            <div style="width: 40%; height: 100%; background: var(--success);"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                renderActiveMembers();
                break;

            case 'members':
                title.innerText = 'Members Management';
                subtitle.innerText = 'Manage and track your gym members';
                contentArea.innerHTML = `
                    <div class="data-section fade-in">
                        <div class="section-header">
                            <h2>All Registered Members</h2>
                            <button class="btn-primary" onclick="showAddMemberModal()"><i class="fas fa-plus"></i> Add New Member</button>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>FULL NAME</th>
                                        <th>PHONE</th>
                                        <th>CITY</th>
                                        <th>STATUS</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody id="members-table-body">
                                    ${renderMembersTable()}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                break;

            case 'trainers':
                title.innerText = 'Trainers';
                subtitle.innerText = 'Expert trainers specializing in various disciplines';
                contentArea.innerHTML = `
                    <div class="data-section fade-in" style="background: transparent; border: none; padding: 0;">
                        <div class="section-header" style="background: var(--surface-color); padding: 1.5rem; border-radius: var(--card-radius); border: 1px solid var(--border-color); margin-bottom: 2rem;">
                            <h2>Gym Professional Staff</h2>
                            <button class="btn-primary" onclick="showAddTrainerModal()"><i class="fas fa-plus"></i> Add Trainer</button>
                        </div>
                        <div class="stats-grid" id="trainers-grid">
                            ${renderTrainersGrid()}
                        </div>
                    </div>
                `;
                break;

            case 'plans':
                title.innerText = 'Membership Plans';
                subtitle.innerText = 'Configure and view available subscription tiers';
                contentArea.innerHTML = `
                    <div class="stats-grid fade-in">
                        ${plansData.map(p => `
                            <div class="stat-card" style="border-top: 4px solid var(--accent-color);">
                                <div class="stat-label">${p.duration} Months</div>
                                <div class="stat-value">${p.name}</div>
                                <div style="font-size: 1.5rem; color: var(--gold-color); margin-top: 10px;">₹${p.fee.toLocaleString()}</div>
                                <button class="btn-primary" style="margin-top: 20px; width: 100%; background: transparent; border: 1px solid var(--accent-color); color: var(--accent-color);">Edit Plan</button>
                            </div>
                        `).join('')}
                    </div>
                `;
                break;

            case 'revenue':
                title.innerText = 'Revenue & Payments';
                subtitle.innerText = 'Track all financial transactions and gym income';
                contentArea.innerHTML = `
                    <div class="data-section fade-in">
                        <div class="section-header">
                            <h2>Transaction History</h2>
                            <div class="header-actions">
                                <span style="margin-right: 15px; font-weight: 600; color: var(--gold-color);">Total: ₹${paymentsData.reduce((acc, p) => acc + p.amount, 0).toLocaleString()}</span>
                                <button class="btn-primary" onclick="showAddPaymentModal()"><i class="fas fa-plus"></i> Add Payment</button>
                            </div>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>MEMBER</th>
                                        <th>AMOUNT</th>
                                        <th>DATE</th>
                                        <th>METHOD</th>
                                        <th>STATUS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${paymentsData.map(p => `
                                        <tr>
                                            <td>#PY-${p.id.toString().padStart(3, '0')}</td>
                                            <td style="font-weight: 600;">${p.member}</td>
                                            <td style="color: var(--gold-color); font-weight: 700;">₹${p.amount.toLocaleString()}</td>
                                            <td>${p.date}</td>
                                            <td><span class="method-tag">${p.method}</span></td>
                                            <td><span class="status-pill status-Active">${p.status}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                break;

            case 'attendance':
                title.innerText = 'Attendance Tracking';
                subtitle.innerText = 'Monitor daily member check-ins and check-outs';
                contentArea.innerHTML = `
                    <div class="data-section fade-in">
                        <div class="section-header">
                            <h2>Daily Attendance Log</h2>
                            <div class="header-actions">
                                <button class="btn-secondary" style="margin-right: 10px;" onclick="showAttendanceSummary()"><i class="fas fa-file-alt"></i> Summary</button>
                                <button class="btn-primary" onclick="showMarkAttendanceModal()"><i class="fas fa-clock"></i> Mark Attendance</button>
                            </div>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>MEMBER</th>
                                        <th>DATE</th>
                                        <th>CHECK IN</th>
                                        <th>CHECK OUT</th>
                                        <th>DURATION</th>
                                    </tr>
                                </thead>
                                <tbody id="attendance-table-body">
                                    ${renderAttendanceTable()}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                break;

            default:
                contentArea.innerHTML = `<div class="fade-in" style="text-align:center; padding: 100px;">
                    <i class="fas fa-tools" style="font-size: 3rem; color: var(--surface-hover); margin-bottom: 20px;"></i>
                    <h2>This module is under construction</h2>
                    <p style="color: var(--text-secondary);">We are setting up the ${view} module for you.</p>
                </div>`;
        }
    }, 300);
}

// Helper Rendering Functions
function renderMembersTable() {
    return membersData.map(m => `
        <tr>
            <td>#${m.id.toString().padStart(3, '0')}</td>
            <td style="font-weight: 600;">${m.name}</td>
            <td style="color: var(--text-secondary);">${m.phone}</td>
            <td>${m.city}</td>
            <td><span class="status-pill status-${m.status}">${m.status}</span></td>
            <td><i class="fas fa-ellipsis-v" style="cursor:pointer; color: var(--text-secondary);"></i></td>
        </tr>
    `).join('');
}

function renderTrainersGrid() {
    return trainersData.map(t => `
        <div class="stat-card" style="text-align: center; display: flex; flex-direction: column; align-items: center;">
            <div class="user-img" style="width: 80px; height: 80px; margin-bottom: 1.5rem; border: 3px solid var(--accent-color); padding: 5px; background: none;">
                <div style="width: 100%; height: 100%; border-radius: 50%; background: var(--surface-hover); display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-user-tie" style="font-size: 2rem; color: var(--accent-color);"></i>
                </div>
            </div>
            <h3 style="font-size: 1.2rem; margin-bottom: 5px;">${t.name}</h3>
            <p style="color: var(--gold-color); font-weight: 500; font-size: 0.9rem; margin-bottom: 15px;">${t.specialty}</p>
            <div style="width: 100%; padding-top: 15px; border-top: 1px solid var(--border-color); display: flex; justify-content: center; gap: 20px;">
                <div style="text-align: center;">
                    <p style="font-size: 0.75rem; color: var(--text-secondary);">Salary</p>
                    <p style="font-weight: 700;">₹${t.salary.toLocaleString()}</p>
                </div>
                <div style="text-align: center;">
                    <p style="font-size: 0.75rem; color: var(--text-secondary);">Students</p>
                    <p style="font-weight: 700;">${Math.floor(Math.random() * 20) + 5}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function renderAttendanceTable() {
    return attendanceData.map(a => `
        <tr>
            <td>#AT-${a.id.toString().padStart(3, '0')}</td>
            <td style="font-weight: 600;">${a.member}</td>
            <td>${a.date}</td>
            <td style="color: var(--success); font-weight: 500;">${a.checkIn}</td>
            <td style="color: var(--danger); font-weight: 500;">${a.checkOut}</td>
            <td>
                ${a.checkOut === '--' ? `<button class="status-pill status-Active" style="border:none; cursor:pointer;" onclick="handleCheckout(${a.id})">Checkout</button>` : 'Finished'}
            </td>
        </tr>
    `).join('');
}

function handleCheckout(id) {
    const record = attendanceData.find(a => a.id === id);
    if (record) {
        const now = new Date();
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        const hours12 = now.getHours() % 12 || 12;
        record.checkOut = `${hours12}:${now.getMinutes().toString().padStart(2, '0')} ${ampm}`;
        const tableBody = document.getElementById('attendance-table-body');
        if (tableBody) tableBody.innerHTML = renderAttendanceTable();
    }
}

// Modal Logic
function showModal(content) {
    const container = document.getElementById('modal-container');
    container.innerHTML = `
        <div class="modal-content fade-in">
            ${content}
        </div>
    `;
    container.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal-container').style.display = 'none';
}

function showAddMemberModal() {
    const form = `
        <div class="modal-header">
            <h3>Add New Member</h3>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="add-member-form" onsubmit="handleMemberSubmit(event)">
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="member-name" required placeholder="e.g. Mahesh Babu">
            </div>
            <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" id="member-phone" required placeholder="9876543210">
            </div>
            <div class="form-group">
                <label>City</label>
                <input type="text" id="member-city" required placeholder="Hyderabad">
            </div>
            <div class="form-group">
                <label>Gender</label>
                <select id="member-gender">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Add Member</button>
            </div>
        </form>
    `;
    showModal(form);
}

function showAddTrainerModal() {
    const form = `
        <div class="modal-header">
            <h3>Add New Trainer</h3>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="add-trainer-form" onsubmit="handleTrainerSubmit(event)">
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="trainer-name" required placeholder="e.g. John Doe">
            </div>
            <div class="form-group">
                <label>Specialization</label>
                <input type="text" id="trainer-specialty" required placeholder="e.g. Yoga, CrossFit">
            </div>
            <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" id="trainer-phone" required placeholder="9123456700">
            </div>
            <div class="form-group">
                <label>Monthly Salary (₹)</label>
                <input type="number" id="trainer-salary" required placeholder="25000">
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Add Trainer</button>
            </div>
        </form>
    `;
    showModal(form);
}

function showMarkAttendanceModal() {
    const options = membersData.map(m => `<option value="${m.name}">${m.name}</option>`).join('');
    const form = `
        <div class="modal-header">
            <h3>Mark Attendance</h3>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="attendance-form" onsubmit="handleAttendanceSubmit(event)">
            <div class="form-group">
                <label>Select Member</label>
                <select id="attendance-member">${options}</select>
            </div>
            <div class="form-group">
                <label>Check-In Time</label>
                <input type="time" id="check-in" required value="${new Date().toTimeString().slice(0, 5)}">
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Mark Present</button>
            </div>
        </form>
    `;
    showModal(form);
}

function showAddPaymentModal() {
    const options = membersData.map(m => `<option value="${m.name}">${m.name}</option>`).join('');
    const form = `
        <div class="modal-header">
            <h3>Record New Payment</h3>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="payment-form" onsubmit="handlePaymentSubmit(event)">
            <div class="form-group">
                <label>Select Member</label>
                <select id="payment-member">${options}</select>
            </div>
            <div class="form-group">
                <label>Amount (₹)</label>
                <input type="number" id="payment-amount" required placeholder="1000">
            </div>
            <div class="form-group">
                <label>Payment Method</label>
                <select id="payment-method">
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Cash</option>
                    <option value="NetBanking">NetBanking</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Record Payment</button>
            </div>
        </form>
    `;
    showModal(form);
}

// Form Handlers
function handlePaymentSubmit(e) {
    e.preventDefault();
    const newPayment = {
        id: paymentsData.length + 1,
        member: document.getElementById('payment-member').value,
        amount: parseInt(document.getElementById('payment-amount').value),
        date: new Date().toISOString().split('T')[0],
        method: document.getElementById('payment-method').value,
        status: 'Paid'
    };
    paymentsData.push(newPayment);
    closeModal();
    const tableBody = document.getElementById('revenue-table-body'); // wait, I should check the id used in revenue view
    switchView('revenue'); // Simpler to just re-render the view
}

function handleMemberSubmit(e) {
    e.preventDefault();
    const newMember = {
        id: membersData.length + 1,
        name: document.getElementById('member-name').value,
        phone: document.getElementById('member-phone').value,
        city: document.getElementById('member-city').value,
        gender: document.getElementById('member-gender').value,
        join_date: new Date().toISOString().split('T')[0],
        status: 'Active',
        plan: 'Monthly Plan'
    };
    membersData.push(newMember);
    closeModal();
    const tableBody = document.getElementById('members-table-body');
    if (tableBody) tableBody.innerHTML = renderMembersTable();
}

function handleAttendanceSubmit(e) {
    e.preventDefault();
    const checkIn = document.getElementById('check-in').value;
    // Format 24h to 12h AM/PM
    const [hours, minutes] = checkIn.split(':');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    const formattedCheckIn = `${hours12}:${minutes} ${ampm}`;

    const newAttendance = {
        id: attendanceData.length + 1,
        member: document.getElementById('attendance-member').value,
        date: new Date().toISOString().split('T')[0],
        checkIn: formattedCheckIn,
        checkOut: '--'
    };
    attendanceData.push(newAttendance);
    closeModal();
    const tableBody = document.getElementById('attendance-table-body');
    if (tableBody) tableBody.innerHTML = renderAttendanceTable();
}

function handleTrainerSubmit(e) {
    e.preventDefault();
    const newTrainer = {
        id: trainersData.length + 1,
        name: document.getElementById('trainer-name').value,
        specialty: document.getElementById('trainer-specialty').value,
        phone: document.getElementById('trainer-phone').value,
        email: document.getElementById('trainer-name').value.toLowerCase().split(' ').join('') + '@gym.com',
        salary: parseInt(document.getElementById('trainer-salary').value)
    };
    trainersData.push(newTrainer);
    closeModal();
    const activeView = document.querySelector('.nav-item.active').getAttribute('data-view');
    if (activeView === 'trainers') {
        switchView('trainers');
    }
}

function showAttendanceSummary() {
    alert(`Today's Attendance: ${attendanceData.filter(a => a.date === new Date().toISOString().split('T')[0]).length} members present.`);
}
