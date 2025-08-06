// Extended user data with more properties
const users = [
    { name: "Ava Thompson", points: 870, streak: 12, badge: "🔥", isFriend: true },
    { name: "Liam Patel", points: 920, streak: 8, badge: "⭐", isFriend: false },
    { name: "Maya Kim", points: 860, streak: 15, badge: "💎", isFriend: true },
    { name: "Noah Singh", points: 980, streak: 20, badge: "👑", isFriend: false },
    { name: "Sophia Hernandez", points: 740, streak: 5, badge: "🌟", isFriend: true },
    { name: "Elijah Brown", points: 890, streak: 10, badge: "🎯", isFriend: false },
    { name: "Isabella Wang", points: 760, streak: 7, badge: "🏆", isFriend: true },
    { name: "James Carter", points: 810, streak: 9, badge: "⚡", isFriend: false },
    { name: "Olivia Nguyen", points: 950, streak: 18, badge: "🚀", isFriend: true },
    { name: "Lucas Martinez", points: 820, streak: 6, badge: "🌊", isFriend: false },
    { name: "Emma Rodriguez", points: 780, streak: 11, badge: "🎨", isFriend: true },
    { name: "Alexander Chen", points: 930, streak: 14, badge: "🎪", isFriend: false },
    { name: "Mia Johnson", points: 850, streak: 13, badge: "🎭", isFriend: true },
    { name: "Ethan Davis", points: 790, streak: 4, badge: "🎲", isFriend: false },
    { name: "Charlotte Lee", points: 880, streak: 16, badge: "🎸", isFriend: true }
];

let currentFilter = 'all';
let sortColumn = 2; // Default sort by points
let sortDirection = 'desc';

// Get user's rank and stats
function getUserStats() {
    const sortedUsers = [...users].sort((a, b) => b.points - a.points);
    const userIndex = sortedUsers.findIndex(user => user.name === "James Carter");
    return {
        rank: userIndex + 1,
        points: sortedUsers[userIndex].points,
        progress: Math.min(100, Math.round((sortedUsers[userIndex].points / 1000) * 100))
    };
}

// Update user stats display
function updateUserStats() {
    const stats = getUserStats();
    document.getElementById('user-rank').textContent = `#${stats.rank}`;
    document.getElementById('user-points').textContent = stats.points;
    document.getElementById('weekly-progress').textContent = `${stats.progress}%`;
}

// Get rank medal emoji
function getRankMedal(rank) {
    switch(rank) {
        case 1: return '🥇';
        case 2: return '🥈';
        case 3: return '🥉';
        default: return rank;
    }
}

// Filter users based on current filter
function getFilteredUsers() {
    let filteredUsers = [...users];
    
    switch(currentFilter) {
        case 'top5':
            filteredUsers = filteredUsers.sort((a, b) => b.points - a.points).slice(0, 5);
            break;
        case 'friends':
            filteredUsers = filteredUsers.filter(user => user.isFriend);
            break;
        default:
            // 'all' - no filtering needed
            break;
    }
    
    return filteredUsers;
}

// Populate leaderboard with animation
function populateLeaderboard() {
    const tbody = document.getElementById('leaderboard-body');
    const leaderboardSection = document.querySelector('.leaderboard-section');
    
    // Add loading state
    leaderboardSection.classList.add('loading');
    
    setTimeout(() => {
        tbody.innerHTML = "";
        let filteredUsers = getFilteredUsers();
        
        // Sort users based on current sort settings
        filteredUsers.sort((a, b) => {
            let aVal, bVal;
            
            switch(sortColumn) {
                case 0: // Rank (by points)
                    aVal = a.points;
                    bVal = b.points;
                    return sortDirection === 'desc' ? bVal - aVal : aVal - bVal;
                case 1: // Name
                    aVal = a.name.toLowerCase();
                    bVal = b.name.toLowerCase();
                    return sortDirection === 'desc' ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
                case 2: // Points
                    aVal = a.points;
                    bVal = b.points;
                    return sortDirection === 'desc' ? bVal - aVal : aVal - bVal;
                default:
                    return 0;
            }
        });
        
        // Create table rows with enhanced styling
        filteredUsers.forEach((user, index) => {
            const tr = document.createElement('tr');
            const rank = index + 1;
            const isCurrentUser = user.name === "James Carter";
            
            if (isCurrentUser) {
                tr.classList.add('current-user');
                tr.style.background = 'rgba(102, 126, 234, 0.2)';
                tr.style.border = '2px solid rgba(102, 126, 234, 0.4)';
            }
            
            tr.innerHTML = `
                <td>
                    <span class="rank-medal">${getRankMedal(rank)}</span>
                </td>
                <td>
                    <strong>${user.name}</strong>
                    ${isCurrentUser ? '<span style="color: #4ade80; margin-left: 0.5rem;">👤</span>' : ''}
                </td>
                <td>
                    <span class="points-badge">${user.points.toLocaleString()}</span>
                </td>
                <td>
                    <span class="streak-indicator">
                        🔥 ${user.streak} days
                    </span>
                </td>
                <td>
                    <span class="badge-icon">${user.badge}</span>
                </td>
            `;
            
            // Add staggered animation delay
            tr.style.animationDelay = `${index * 0.1}s`;
            tbody.appendChild(tr);
        });
        
        // Remove loading state
        leaderboardSection.classList.remove('loading');
        
        // Update user stats
        updateUserStats();
    }, 500);
}

// Sort table by column
function sortTable(colIndex) {
    // Update sort indicators
    document.querySelectorAll('.sort-icon').forEach(icon => {
        icon.textContent = '⬍';
        icon.style.opacity = '0.5';
    });
    
    if (sortColumn === colIndex) {
        sortDirection = sortDirection === 'desc' ? 'asc' : 'desc';
    } else {
        sortColumn = colIndex;
        sortDirection = 'desc';
    }
    
    // Update active sort indicator
    const activeIcon = document.querySelectorAll('.sort-icon')[colIndex];
    activeIcon.textContent = sortDirection === 'desc' ? '⬇' : '⬆';
    activeIcon.style.opacity = '1';
    
    populateLeaderboard();
}

// Filter leaderboard
function filterBy(filter) {
    currentFilter = filter;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    // Add filter animation
    const leaderboardContainer = document.querySelector('.leaderboard-container');
    leaderboardContainer.style.transform = 'scale(0.95)';
    leaderboardContainer.style.opacity = '0.7';
    
    setTimeout(() => {
        populateLeaderboard();
        leaderboardContainer.style.transform = 'scale(1)';
        leaderboardContainer.style.opacity = '1';
    }, 200);
}

// Refresh leaderboard with random point changes
function refreshLeaderboard() {
    const refreshBtn = document.querySelector('.refresh-btn');
    refreshBtn.style.pointerEvents = 'none';
    
    // Simulate some random point changes
    users.forEach(user => {
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10 points
        user.points = Math.max(0, user.points + change);
        
        // Occasionally update streak
        if (Math.random() > 0.8) {
            user.streak += Math.random() > 0.5 ? 1 : -1;
            user.streak = Math.max(0, user.streak);
        }
    });
    
    // Animate refresh button
    let rotations = 0;
    const rotateInterval = setInterval(() => {
        rotations += 45;
        refreshBtn.style.transform = `translateY(-2px) rotate(${rotations}deg)`;
        
        if (rotations >= 360) {
            clearInterval(rotateInterval);
            refreshBtn.style.transform = 'translateY(-2px) rotate(0deg)';
            refreshBtn.style.pointerEvents = 'auto';
        }
    }, 50);
    
    populateLeaderboard();
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add click sound effect (visual feedback)
    document.querySelectorAll('button, th.sortable, .filter-btn').forEach(element => {
        element.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
    
    // Add hover effect for table rows
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('tbody tr')) {
            const row = e.target.closest('tbody tr');
            row.style.background = 'rgba(255, 255, 255, 0.1)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('tbody tr')) {
            const row = e.target.closest('tbody tr');
            if (!row.classList.contains('current-user')) {
                row.style.background = '';
            }
        }
    });
}

// Modal functions
function openJoinModal() {
    const modal = document.getElementById('joinModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Focus on first input
    setTimeout(() => {
        document.getElementById('userName').focus();
    }, 100);
}

function closeJoinModal() {
    const modal = document.getElementById('joinModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('joinForm').reset();
    clearFormErrors();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('joinModal');
    if (event.target === modal) {
        closeJoinModal();
    }
}

// Form validation functions
function validateForm(formData) {
    const errors = [];
    
    if (!formData.userName.trim()) {
        errors.push({ field: 'userName', message: 'Name is required' });
    } else if (formData.userName.trim().length < 2) {
        errors.push({ field: 'userName', message: 'Name must be at least 2 characters' });
    }
    
    if (formData.userPoints < 0 || formData.userPoints > 1000) {
        errors.push({ field: 'userPoints', message: 'Points must be between 0 and 1000' });
    }
    
    if (formData.userStreak < 0 || formData.userStreak > 365) {
        errors.push({ field: 'userStreak', message: 'Streak must be between 0 and 365 days' });
    }
    
    if (!formData.userBadge) {
        errors.push({ field: 'userBadge', message: 'Please select a badge' });
    }
    
    // Check if name already exists
    const nameExists = users.some(user => 
        user.name.toLowerCase() === formData.userName.trim().toLowerCase()
    );
    
    if (nameExists) {
        errors.push({ field: 'userName', message: 'This name already exists on the leaderboard' });
    }
    
    return errors;
}

function displayFormErrors(errors) {
    clearFormErrors();
    
    errors.forEach(error => {
        const field = document.getElementById(error.field);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.cssText = `
            color: #ef4444;
            font-size: 0.8rem;
            margin-top: 0.3rem;
            animation: slideDown 0.3s ease-out;
        `;
        errorDiv.textContent = error.message;
        
        field.style.borderColor = '#ef4444';
        field.parentNode.appendChild(errorDiv);
    });
}

function clearFormErrors() {
    // Remove error messages
    document.querySelectorAll('.field-error').forEach(error => error.remove());
    
    // Reset field styles
    document.querySelectorAll('#joinForm input, #joinForm select').forEach(field => {
        field.style.borderColor = 'rgba(102, 126, 234, 0.2)';
    });
}

// Handle form submission
function handleJoinSubmit(event) {
    event.preventDefault();
    
    const formData = {
        userName: document.getElementById('userName').value,
        userPoints: parseInt(document.getElementById('userPoints').value),
        userStreak: parseInt(document.getElementById('userStreak').value),
        userBadge: document.getElementById('userBadge').value,
        isFriend: document.getElementById('isFriend').checked
    };
    
    // Validate form
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
        displayFormErrors(errors);
        return;
    }
    
    // Disable submit button
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Adding...';
    
    // Simulate API call delay
    setTimeout(() => {
        // Add new user to the leaderboard
        const newUser = {
            name: formData.userName.trim(),
            points: formData.userPoints,
            streak: formData.userStreak,
            badge: formData.userBadge,
            isFriend: formData.isFriend
        };
        
        users.push(newUser);
        
        // Show success message
        showSuccessMessage(newUser.name);
        
        // Refresh leaderboard
        populateLeaderboard();
        
        // Close modal after showing success
        setTimeout(() => {
            closeJoinModal();
            
            // Show achievement notification
            showAchievement(`${newUser.name} joined the leaderboard!`, '🎉');
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
        
    }, 800);
}

function showSuccessMessage(userName) {
    const form = document.getElementById('joinForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `🎉 Welcome ${userName}! You've been added to the leaderboard.`;
    
    form.insertBefore(successDiv, form.firstChild);
    
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 3000);
}

// Add user search/filter functionality
function searchUsers(query) {
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase())
    );
    
    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = "";
    
    if (filteredUsers.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td colspan="5" style="text-align: center; padding: 2rem; color: rgba(255, 255, 255, 0.6);">
                No users found matching "${query}"
            </td>
        `;
        tbody.appendChild(tr);
        return;
    }
    
    // Sort and display filtered users
    filteredUsers.sort((a, b) => b.points - a.points);
    filteredUsers.forEach((user, index) => {
        const tr = document.createElement('tr');
        const rank = index + 1;
        const isCurrentUser = user.name === "James Carter";
        
        if (isCurrentUser) {
            tr.style.background = 'rgba(102, 126, 234, 0.2)';
            tr.style.border = '2px solid rgba(102, 126, 234, 0.4)';
        }
        
        tr.innerHTML = `
            <td><span class="rank-medal">${getRankMedal(rank)}</span></td>
            <td>
                <strong>${user.name}</strong>
                ${isCurrentUser ? '<span style="color: #4ade80; margin-left: 0.5rem;">👤</span>' : ''}
            </td>
            <td><span class="points-badge">${user.points.toLocaleString()}</span></td>
            <td><span class="streak-indicator">🔥 ${user.streak} days</span></td>
            <td><span class="badge-icon">${user.badge}</span></td>
        `;
        
        tr.style.animationDelay = `${index * 0.1}s`;
        tbody.appendChild(tr);
    });
}

// Auto-refresh leaderboard every 30 seconds
setInterval(() => {
    // Small random updates to keep the leaderboard dynamic
    if (Math.random() > 0.7) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        randomUser.points += Math.floor(Math.random() * 10) + 1;
        populateLeaderboard();
    }
}, 30000);

// Add achievement notifications
function showAchievement(message, icon = '🎉') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        transform: translateX(400px);
        transition: all 0.5s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    notification.innerHTML = `<span style="font-size: 1.2rem; margin-right: 0.5rem;">${icon}</span>${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Simulate random achievements
function triggerRandomAchievement() {
    const achievements = [
        { message: "New high score achieved!", icon: "🏆" },
        { message: "7-day streak milestone!", icon: "🔥" },
        { message: "Friend challenge completed!", icon: "👥" },
        { message: "Weekly goal reached!", icon: "🎯" },
        { message: "Wellness badge earned!", icon: "🌟" }
    ];
    
    if (Math.random() > 0.95) { // 5% chance
        const achievement = achievements[Math.floor(Math.random() * achievements.length)];
        showAchievement(achievement.message, achievement.icon);
    }
}

// Add point animation when points change
function animatePointChange(element, oldValue, newValue) {
    const diff = newValue - oldValue;
    if (diff === 0) return;
    
    const changeElement = document.createElement('span');
    changeElement.textContent = diff > 0 ? `+${diff}` : `${diff}`;
    changeElement.style.cssText = `
        position: absolute;
        color: ${diff > 0 ? '#4ade80' : '#ef4444'};
        font-weight: bold;
        font-size: 0.8rem;
        animation: pointFloat 2s ease-out forwards;
        pointer-events: none;
        z-index: 10;
    `;
    
    // Add floating animation CSS if not exists
    if (!document.getElementById('pointAnimation')) {
        const style = document.createElement('style');
        style.id = 'pointAnimation';
        style.textContent = `
            @keyframes pointFloat {
                0% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-30px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = 'relative';
    element.appendChild(changeElement);
    
    setTimeout(() => changeElement.remove(), 2000);
}

// Enhanced refresh with point animations
function refreshLeaderboardEnhanced() {
    const refreshBtn = document.querySelector('.refresh-btn');
    refreshBtn.style.pointerEvents = 'none';
    
    // Store old points for animation
    const oldPoints = {};
    users.forEach(user => {
        oldPoints[user.name] = user.points;
    });
    
    // Simulate some random point changes
    users.forEach(user => {
        const change = Math.floor(Math.random() * 21) - 10;
        user.points = Math.max(0, user.points + change);
        
        if (Math.random() > 0.8) {
            user.streak += Math.random() > 0.5 ? 1 : -1;
            user.streak = Math.max(0, user.streak);
        }
    });
    
    // Animate refresh button
    let rotations = 0;
    const rotateInterval = setInterval(() => {
        rotations += 45;
        refreshBtn.style.transform = `translateY(-2px) rotate(${rotations}deg)`;
        
        if (rotations >= 360) {
            clearInterval(rotateInterval);
            refreshBtn.style.transform = 'translateY(-2px) rotate(0deg)';
            refreshBtn.style.pointerEvents = 'auto';
        }
    }, 50);
    
    populateLeaderboard();
    triggerRandomAchievement();
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    populateLeaderboard();
    addInteractiveFeatures();
    
    // Replace the original refresh function
    window.refreshLeaderboard = refreshLeaderboardEnhanced;
    
    // Add welcome animation
    setTimeout(() => {
        document.querySelector('.leaderboard-section').style.opacity = '1';
        document.querySelector('.leaderboard-section').style.transform = 'translateY(0)';
    }, 200);
    
    // Show welcome achievement
    setTimeout(() => {
        showAchievement("Welcome back to your dashboard!", "👋");
    }, 1000);
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'r':
                e.preventDefault();
                refreshLeaderboardEnhanced();
                break;
            case '1':
                e.preventDefault();
                filterBy('all');
                break;
            case '2':
                e.preventDefault();
                filterBy('top5');
                break;
            case '3':
                e.preventDefault();
                filterBy('friends');
                break;
            case 'j':
                e.preventDefault();
                openJoinModal();
                break;
        }
    }
    
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('joinModal');
        if (modal.style.display === 'block') {
            closeJoinModal();
        }
    }
});

// Placeholder functions for navigation (to prevent errors)
function showPage(page) {
    console.log(`Navigating to ${page} page`);
    // Add navigation logic here
}

function openModal(modalType) {
    console.log(`Opening ${modalType} modal`);
    // Add modal logic here
}

// Export functions for global access
window.populateLeaderboard = populateLeaderboard;
window.sortTable = sortTable;
window.filterBy = filterBy;
window.openJoinModal = openJoinModal;
window.closeJoinModal = closeJoinModal;
window.handleJoinSubmit = handleJoinSubmit;