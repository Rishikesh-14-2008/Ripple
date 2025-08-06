// Mentor data - AI wellness mentors
const mentors = [
    {
        id: 1,
        name: "Alex Chen",
        age: 28,
        avatar: "🧑‍⚕️",
        title: "Fitness & Nutrition Coach",
        experience: "5 years",
        position: { x: 20, y: 15 },
        status: "available",
        rating: 4.9,
        sessions: 1247,
        bio: "Hi! I'm Alex, a fitness coach specializing in teen fitness and nutrition. I help young people develop healthy habits through personalized workout plans and meal guidance. My approach focuses on building sustainable lifestyle changes that fit into your busy school schedule.",
        specialties: ["Strength Training", "Meal Planning", "Sports Nutrition", "Body Composition"],
        responseTime: "< 2 minutes",
        languages: ["English", "Spanish", "Mandarin"]
    },
    {
        id: 2,
        name: "Sarah Johnson",
        age: 25,
        avatar: "🧠",
        title: "Mental Wellness Guide",
        experience: "4 years",
        position: { x: 60, y: 25 },
        status: "available",
        rating: 4.8,
        sessions: 892,
        bio: "I'm Sarah, your  mental wellness companion! I specialize in helping teens navigate stress, anxiety, and emotional challenges. Together, we'll develop coping strategies, mindfulness practices, and build emotional resilience for your journey ahead.",
        specialties: ["Stress Management", "Mindfulness", "Anxiety Support", "Sleep Hygiene"],
        responseTime: "< 1 minute",
        languages: ["English", "French"]
    },
    {
        id: 3,
        name: "Mike Rodriguez",
        age: 30,
        avatar: "💪",
        title: "Athletic Performance Coach",
        experience: "7 years",
        position: { x: 80, y: 45 },
        status: "busy",
        rating: 4.9,
        sessions: 2104,
        bio: "Hey there! I'm Mike, an coach focused on athletic performance and injury prevention. Whether you're training for school sports or just want to get stronger, I'll help you reach your goals safely and effectively.",
        specialties: ["Athletic Training", "Injury Prevention", "Recovery", "Performance Analysis"],
        responseTime: "< 5 minutes",
        languages: ["English", "Spanish"]
    },
    {
        id: 4,
        name: "Emma Wilson",
        age: 26,
        avatar: "🌱",
        title: "Holistic Wellness Mentor",
        experience: "3 years",
        position: { x: 35, y: 60 },
        status: "available",
        rating: 4.7,
        sessions: 634,
        bio: "I'm Emma, your holistic wellness mentor! I believe in treating the whole person - mind, body, and spirit. Let's work together to create a balanced approach to your health that includes nutrition, movement, rest, and personal growth.",
        specialties: ["Holistic Health", "Yoga", "Meditation", "Life Balance"],
        responseTime: "< 3 minutes",
        languages: ["English", "German"]
    },
    {
        id: 5,
        name: "David Kim",
        age: 32,
        avatar: "😴",
        title: "Sleep & Recovery Specialist",
        experience: "6 years",
        position: { x: 15, y: 80 },
        status: "available",
        rating: 4.8,
        sessions: 1453,
        bio: "Hi! I'm David, and I'm passionate about helping teens optimize their sleep and recovery. Good sleep is the foundation of everything - from academic performance to physical health. Let me help you develop better sleep habits!",
        specialties: ["Sleep Optimization", "Recovery Planning", "Circadian Rhythms", "Stress Reduction"],
        responseTime: "< 2 minutes",
        languages: ["English", "Korean", "Japanese"]
    },
    {
        id: 6,
        name: "Jessica Brown",
        age: 27,
        avatar: "🥗",
        title: "Teen Nutrition Expert",
        experience: "4 years",
        position: { x: 70, y: 70 },
        status: "available",
        rating: 4.9,
        sessions: 978,
        bio: "I'm Jessica, your nutrition expert specializing in teen dietary needs! Growing bodies need proper fuel, and I'm here to help you understand nutrition in a fun, practical way that works with your lifestyle and preferences.",
        specialties: ["Teen Nutrition", "Meal Prep", "Healthy Recipes", "Dietary Planning"],
        responseTime: "< 1 minute",
        languages: ["English", "Italian"]
    }
];

// Initialize the mentor map
function initializeMentorMap() {
    const mapContainer = document.getElementById('mentorMap');
    const chipsContainer = document.getElementById('mentorChips');
    
    mentors.forEach(mentor => {
        // Create mentor pin on map
        const pin = document.createElement('div');
        pin.className = `mentor-pin ${mentor.status}`;
        pin.style.left = `${mentor.position.x}%`;
        pin.style.top = `${mentor.position.y}%`;
        pin.innerHTML = `
            ${mentor.avatar}
            <div class="mentor-tooltip">${mentor.name} - ${mentor.title}</div>
        `;
        pin.onclick = () => showMentorDetails(mentor.id);
        
        // Add pulse animation to available mentors
        if (mentor.status === 'available') {
            pin.classList.add('pulse');
        }
        
        mapContainer.appendChild(pin);
        
        // Create mentor chip for quick access
        const chip = document.createElement('div');
        chip.className = `mentor-chip ${mentor.status}`;
        chip.textContent = `${mentor.name} - ${mentor.title.split(' ')[0]}`;
        chip.onclick = () => showMentorDetails(mentor.id);
        
        chipsContainer.appendChild(chip);
    });
}

// Show mentor details in modal
function showMentorDetails(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    if (!mentor) return;
    
    const modal = document.getElementById('mentorModal');
    const detailsContainer = document.getElementById('mentorDetails');
    
    detailsContainer.innerHTML = `
        <div class="mentor-profile">
            <div class="mentor-avatar">${mentor.avatar}</div>
            <h2 class="mentor-name">${mentor.name}</h2>
            <p class="mentor-title">${mentor.title}</p>
            
            <div class="mentor-stats">
                <div class="mentor-stat">
                    <div class="mentor-stat-number">${mentor.rating}</div>
                    <div class="mentor-stat-label">Rating</div>
                </div>
                <div class="mentor-stat">
                    <div class="mentor-stat-number">${mentor.sessions}</div>
                    <div class="mentor-stat-label">Sessions</div>
                </div>
                <div class="mentor-stat">
                    <div class="mentor-stat-number">${mentor.experience}</div>
                    <div class="mentor-stat-label">Experience</div>
                </div>
                <div class="mentor-stat">
                    <div class="mentor-stat-number">${mentor.responseTime}</div>
                    <div class="mentor-stat-label">Response</div>
                </div>
            </div>
            
            <div class="mentor-bio">
                <h4>About ${mentor.name.split(' ')[0]}</h4>
                <p>${mentor.bio}</p>
            </div>
            
            <div class="mentor-specialties">
                <h4>Specialties</h4>
                <div class="specialty-tags">
                    ${mentor.specialties.map(specialty => 
                        `<span class="specialty-tag">${specialty}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="mentor-specialties">
                <h4>Languages</h4>
                <div class="specialty-tags">
                    ${mentor.languages.map(language => 
                        `<span class="specialty-tag">${language}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="mentor-actions">
                <button class="mentor-btn mentor-btn-primary" onclick="startSession(${mentor.id})">
                    ${mentor.status === 'available' ? 'Start Session' : 'Join Waitlist'}
                </button>
                <button class="mentor-btn mentor-btn-secondary" onclick="sendMessage(${mentor.id})">
                    Send Message
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Close mentor modal
function closeMentorModal() {
    document.getElementById('mentorModal').style.display = 'none';
}

// Start session with mentor
function startSession(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    if (mentor.status === 'available') {
        alert(`Starting a wellness session with ${mentor.name}! You'll be connected shortly.`);
    } else {
        alert(`${mentor.name} is currently busy. You've been added to the waitlist and will be notified when they're available.`);
    }
    closeMentorModal();
}

// Send message to mentor
function sendMessage(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    alert(`Opening message interface with ${mentor.name}. You can send them a message about your wellness goals!`);
    closeMentorModal();
}

// Scroll to mentors section
function scrollToMentors() {
    document.getElementById('mentors').scrollIntoView({ behavior: 'smooth' });
}

// Modal functionality
function openModal(type) {
    document.getElementById('authModal').style.display = 'block';
    if (type === 'register') {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    } else {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    }
}

function closeModal() {
    document.getElementById('authModal').style.display = 'none';
}

function toggleForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const authModal = document.getElementById('authModal');
    const mentorModal = document.getElementById('mentorModal');
    
    if (event.target === authModal) {
        closeModal();
    }
    if (event.target === mentorModal) {
        closeMentorModal();
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Store user session (in real app, this would be handled by backend)
    const userData = {
        email: email,
        isLoggedIn: true,
        loginTime: new Date().toISOString()
    };
    
    // Store in memory for this session
    window.currentUser = userData;
    
    closeModal();
    showPage('dashboard');
    updateAuthButtons();
    
    // Show success message
    alert('Welcome back! You now have access to mentor sessions and personalized features.');
}

// Handle registration  
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const age = document.getElementById('registerAge').value;
    const password = document.getElementById('registerPassword').value;
    
    // Store user data (in real app, this would be handled by backend)
    const userData = {
        name: name,
        email: email,
        age: age,
        isLoggedIn: true,
        joinDate: new Date().toISOString()
    };
    
    // Store in memory for this session
    window.currentUser = userData;
    
    closeModal();
    showPage('dashboard');
    updateAuthButtons();
    
    // Show success message
    alert(`Welcome to Ripple, ${name}! You can now connect with AI mentors and start your wellness journey.`);
}

// Update auth buttons based on login status
function updateAuthButtons() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return; // Buttons don't exist in this version
    
    if (window.currentUser && window.currentUser.isLoggedIn) {
        authButtons.innerHTML = `
            <button class="login" onclick="showPage('dashboard')">Dashboard</button>
            <button class="register" onclick="logout()">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="login" onclick="openModal('login')">Login</button>
            <button class="register" onclick="openModal('register')">Sign Up</button>
        `;
    }
}

// Logout function
function logout() {
    window.currentUser = null;
    updateAuthButtons();
    showPage('home');
    alert('You have been logged out successfully.');
}

// Page navigation (placeholder for future implementation)
function showPage(page) {
    if (page === 'dashboard' && (!window.currentUser || !window.currentUser.isLoggedIn)) {
        openModal('login');
        return;
    }
    
    // This would be implemented with proper routing in a real app
    console.log(`Navigating to ${page} page`);
    
    if (page === 'dashboard') {
        // Create dashboard page
        createDashboard();
    }
}

// Create dashboard page (placeholder)
function createDashboard() {
    alert('Dashboard feature coming soon! This will show your health metrics, recent activities, progress tracking, and connected mentors.');
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mentor map
    initializeMentorMap();
    
    // Update auth buttons
    updateAuthButtons();
    
    // Setup smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Simulate mentor status changes (for demo purposes)
    setInterval(() => {
        const randomMentor = mentors[Math.floor(Math.random() * mentors.length)];
        const wasAvailable = randomMentor.status === 'available';
        
        // Randomly change status
        if (Math.random() < 0.1) { // 10% chance every 5 seconds
            randomMentor.status = randomMentor.status === 'available' ? 'busy' : 'available';
            
            // Update the pin on the map
            const pins = document.querySelectorAll('.mentor-pin');
            pins.forEach(pin => {
                if (pin.innerHTML.includes(randomMentor.avatar)) {
                    pin.className = `mentor-pin ${randomMentor.status}`;
                    if (randomMentor.status === 'available') {
                        pin.classList.add('pulse');
                    } else {
                        pin.classList.remove('pulse');
                    }
                }
            });
            
            // Update the chip
            const chips = document.querySelectorAll('.mentor-chip');
            chips.forEach(chip => {
                if (chip.textContent.includes(randomMentor.name)) {
                    chip.className = `mentor-chip ${randomMentor.status}`;
                }
            });
        }
    }, 5000); // Check every 5 seconds
});