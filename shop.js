// Shop Data
const shopBranches = [
    {
        id: 1,
        name: "Shop 1 – Jalagandapuram",
        location: "Jalagandapuram",
        members: [
            { name: "Shankar", phone: "6379222101" },
            { name: "Selvamani", phone: "8667872122" },
            { name: "Chandru", phone: "8925647720" },
            { name: "Mohan Kumar", phone: "9360796402" }
        ]
    },
    {
        id: 2,
        name: "Shop 2 – Ellampillai",
        location: "Ellampillai",
        members: [
            { name: "Bala", phone: "8072913199" },
            { name: "Rajesh", phone: "7010549416" },
            { name: "Rithika", phone: "9363450264" }
        ]
    },
    {
        id: 3,
        name: "Shop 3 – Attayampatti",
        location: "Attayampatti",
        members: [
            { name: "Chandru", phone: "8925647720" },
            { name: "Bala", phone: "8072913199" }
        ],
        note: "(temporary)"
    }
];

const workingHours = {
    standard: "Morning 9:00 AM – Night 8:00 PM",
    sunday: "Half Day"
};

// Render Shop Modal
const renderShopModal = () => {
    // Check if modal already exists
    if (document.getElementById('shop-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'shop-modal';
    modal.className = 'shop-overlay';

    // Create Modal Content
    let branchesHtml = shopBranches.map((branch, index) => `
        <div class="shop-card animate-slide-up" style="animation-delay: ${index * 100}ms;">
            <div class="shop-header">
                <h3>${branch.name}</h3>
                ${branch.note ? `<span class="badge-temp">${branch.note}</span>` : ''}
            </div>
            
            <div class="shop-hours">
                <i class="fas fa-clock"></i>
                <div>
                    <p>${workingHours.standard}</p>
                    <small>Sunday: ${workingHours.sunday}</small>
                </div>
            </div>

            <div class="shop-members">
                <h4>Staff Members</h4>
                <div class="member-list">
                    ${branch.members.map(member => `
                        <div class="member-item">
                            <span class="member-name">${member.name}</span>
                            <a href="tel:${member.phone}" class="member-phone">
                                <i class="fas fa-phone-alt"></i> ${member.phone}
                            </a>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');

    modal.innerHTML = `
        <div class="shop-modal-content">
            <button class="close-btn" id="close-shop-modal"><i class="fas fa-times"></i></button>
            <h2 class="animate-fade-in">Our Branches</h2>
            <div class="shop-grid">
                ${branchesHtml}
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Initial Trigger for fade in
    requestAnimationFrame(() => {
        modal.classList.add('active');
    });

    // Close Event Listeners
    document.getElementById('close-shop-modal').addEventListener('click', closeShopModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeShopModal();
    });
};

const closeShopModal = () => {
    const modal = document.getElementById('shop-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300); // Wait for transition
    }
};

// Init
document.addEventListener('DOMContentLoaded', () => {
    const shopBtn = document.getElementById('shop-btn');
    if (shopBtn) {
        shopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            renderShopModal();
        });
    }
});
