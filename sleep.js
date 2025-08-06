// Sleep Tracker JavaScript

// Sleep data storage (in a real app, this would be in a database)
let sleepData = [
    {
        id: 1,
        date: '2024-01-15',
        bedtime: '22:30',
        waketime: '06:30',
        quality: 4,
        notes: 'Great night sleep after evening workout. Felt refreshed.'
    },
    {
        id: 2,
        date: '2024-01-14',
        bedtime: '23:00',
        waketime: '07:00',
        quality: 3,
        notes: 'Good sleep but took a while to fall asleep.'
    },
    {
        id: 3,
        date: '2024-01-13',
        bedtime: '22:45',
        waketime: '06:45',
        quality: 5,
        notes: 'Perfect sleep! Felt amazing in the morning.'
    }
];

// DOM elements
const sleepDateInput = document.getElementById('sleep-date');
const bedtimeInput = document.getElementById('bedtime');
const waketimeInput = document.getElementById('waketime');
const sleepNotesInput = document.getElementById('sleep-notes');
const qualityButtons = document.querySelectorAll('.quality-btn');
const saveSleepBtn = document.getElementById('save-sleep');
const clearFormBtn = document.getElementById('clear-form');
const sleepRecordsGrid = document.getElementById('sleep-records');
const modal = document.getElementById('sleep-detail-modal');
const modalClose = document.querySelector('.modal-close');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    sleepDateInput.value = today;
    
    // Add event listeners
    addEventListeners();
    
    // Render sleep records
    renderSleepRecords();
    
    // Update stats
    updateSleepStats();
    
    // Animate progress bars
    animateProgressBars();
}

function addEventListeners() {
    // Quality button selection
    qualityButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            qualityButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Save sleep log
    saveSleepBtn.addEventListener('click', saveSleepLog);
    
    // Clear form
    clearFormBtn.addEventListener('click', clearForm);
    
    // Modal close
    modalClose.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function saveSleepLog() {
    // Get form data
    const date = sleepDateInput.value;
    const bedtime = bedtimeInput.value;
    const waketime = waketimeInput.value;
    const notes = sleepNotesInput.value;
    const activeQualityBtn = document.querySelector('.quality-btn.active');
    const quality = activeQualityBtn ? parseInt(activeQualityBtn.dataset.quality) : 3;
    
    // Validate required fields
    if (!date || !bedtime || !waketime) {
        alert('Please fill in all required fields (date, bedtime, wake time)');
        return;
    }
    
    // Check if entry already exists for this date
    const existingEntry = sleepData.find(entry => entry.date === date);
    
    if (existingEntry) {
        // Update existing entry
        existingEntry.bedtime = bedtime;
        existingEntry.waketime = waketime;
        existingEntry.quality = quality;
        existingEntry.notes = notes;
    } else {
        // Create new entry
        const newEntry = {
            id: sleepData.length + 1,
            date: date,
            bedtime: bedtime,
            waketime: waketime,
            quality: quality,
            notes: notes
        };
        sleepData.unshift(newEntry); // Add to beginning of array
    }
    
    // Re-render records and update stats
    renderSleepRecords();
    updateSleepStats();
    
    // Show success message
    showSuccessMessage('Sleep log saved successfully! 💤');
    
    // Clear form
    clearForm();
}

function clearForm() {
    const today = new Date().toISOString().split('T')[0];
    sleepDateInput.value = today;
    bedtimeInput.value = '22:30';
    waketimeInput.value = '06:30';
    sleepNotesInput.value = '';
    
    // Reset quality buttons
    qualityButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.quality-btn[data-quality="4"]').classList.add('active');
}

function renderSleepRecords() {
    if (sleepData.length === 0) {
        sleepRecordsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.6); padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">😴</div>
                <p>No sleep records yet. Start logging your sleep to see your patterns!</p>
            </div>
        `;
        return;
    }
    
    const recordsHTML = sleepData.map(record => {
        const duration = calculateSleepDuration(record.bedtime, record.waketime);
        const qualityStars = '⭐'.repeat(record.quality);
        const formattedDate = formatDate(record.date);
        const formattedBedtime = formatTime(record.bedtime);
        const formattedWaketime = formatTime(record.waketime);
        
        return `
            <div class="sleep-record-card" onclick="openSleepDetail('${record.id}')">
                <div class="record-header">
                    <div class="record-date">${formattedDate}</div>
                    <div class="record-quality">${qualityStars}</div>
                </div>
                <div class="record-duration">${duration}</div>
                <div class="record-times">
                    <span>🛏️ ${formattedBedtime}</span>
                    <span>⏰ ${formattedWaketime}</span>
                </div>
                ${record.notes ? `<div class="record-notes">"${record.notes}"</div>` : ''}
            </div>
        `;
    }).join('');
    
    sleepRecordsGrid.innerHTML = recordsHTML;
}

function calculateSleepDuration(bedtime, waketime) {
    const [bedHour, bedMin] = bedtime.split(':').map(Number);
    const [wakeHour, wakeMin] = waketime.split(':').map(Number);
    
    let bedtimeMinutes = bedHour * 60 + bedMin;
    let waketimeMinutes = wakeHour * 60 + wakeMin;
    
    // Handle overnight sleep
    if (waketimeMinutes <= bedtimeMinutes) {
        waketimeMinutes += 24 * 60; // Add 24 hours
    }
    
    const totalMinutes = waketimeMinutes - bedtimeMinutes;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
}

function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

function formatTime(timeStr) {
    const [hour, minute] = timeStr.split(':');
    const hour12 = parseInt(hour) > 12 ? parseInt(hour) - 12 : parseInt(hour);
    const period = parseInt(hour) >= 12 ? 'PM' : 'AM';
    const displayHour = hour12 === 0 ? 12 : hour12;
    return `${displayHour}:${minute} ${period}`;
}

function openSleepDetail(recordId) {
    const record = sleepData.find(r => r.id == recordId);
    if (!record) return;
    
    // Populate modal with record data
    document.getElementById('modal-date').textContent = `Sleep Details - ${formatDate(record.date)}`;
    document.getElementById('modal-duration').textContent = calculateSleepDuration(record.bedtime, record.waketime);
    document.getElementById('modal-bedtime').textContent = formatTime(record.bedtime);
    document.getElementById('modal-waketime').textContent = formatTime(record.waketime);
    document.getElementById('modal-quality').textContent = '⭐'.repeat(record.quality);
    document.getElementById('modal-notes').textContent = record.notes || 'No notes recorded.';
    
    // Store current record ID for edit/delete actions
    modal.dataset.recordId = recordId;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function updateSleepStats() {
    if (sleepData.length === 0) return;
    
    // Calculate average sleep duration
    const totalMinutes = sleepData.reduce((total, record) => {
        const [bedHour, bedMin] = record.bedtime.split(':').map(Number);
        const [wakeHour, wakeMin] = record.waketime.split(':').map(Number);
        
        let bedtimeMinutes = bedHour * 60 + bedMin;
        let waketimeMinutes = wakeHour * 60 + wakeMin;
        
        if (waketimeMinutes <= bedtimeMinutes) {
            waketimeMinutes += 24 * 60;
        }
        
        return total + (waketimeMinutes - bedtimeMinutes);
    }, 0);
    
    const avgMinutes = totalMinutes / sleepData.length;
    const avgHours = (avgMinutes / 60).toFixed(1);
    
    // Calculate average quality
    const avgQuality = sleepData.reduce((total, record) => total + record.quality, 0) / sleepData.length;
    const qualityPercentage = Math.round((avgQuality / 5) * 100);
    
    // Calculate consistency (how often within 30 minutes of target bedtime)
    const targetBedtime = 22.5 * 60; // 10:30 PM in minutes
    const consistentNights = sleepData.filter(record => {
        const [bedHour, bedMin] = record.bedtime.split(':').map(Number);
        const bedtimeMinutes = bedHour * 60 + bedMin;
        return Math.abs(bedtimeMinutes - targetBedtime) <= 30;
    }).length;
    const consistencyPercentage = Math.round((consistentNights / sleepData.length) * 100);
    
    // Update DOM elements
    document.getElementById('avg-sleep').textContent = avgHours + 'h';
    document.getElementById('sleep-quality').textContent = qualityPercentage + '%';
    document.getElementById('goal-progress').textContent = sleepData.length;
    document.getElementById('consistency').textContent = consistencyPercentage + '%';
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const targetWidth = bar.style.width || '0%';
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 500);
    });
}

function showSuccessMessage(message) {
    // Create success toast
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4ade80, #22c55e);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        font-weight: 500;
        z-index: 10000;
        box-shadow: 0 10px 25px rgba(74, 222, 128, 0.3);
        animation: slideInRight 0.3s ease-out;
    `;
    toast.textContent = message;
    
    // Add animation keyframes
    if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Edit and Delete functionality for modal
document.addEventListener('DOMContentLoaded', function() {
    const editBtn = document.getElementById('edit-sleep');
    const deleteBtn = document.getElementById('delete-sleep');
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            const recordId = modal.dataset.recordId;
            const record = sleepData.find(r => r.id == recordId);
            
            if (record) {
                // Populate form with record data
                sleepDateInput.value = record.date;
                bedtimeInput.value = record.bedtime;
                waketimeInput.value = record.waketime;
                sleepNotesInput.value = record.notes;
                
                // Set quality button
                qualityButtons.forEach(btn => btn.classList.remove('active'));
                const qualityBtn = document.querySelector(`[data-quality="${record.quality}"]`);
                if (qualityBtn) {
                    qualityBtn.classList.add('active');
                }
                
                // Close modal and scroll to form
                closeModal();
                document.getElementById('log-sleep').scrollIntoView({ behavior: 'smooth' });
                
                showSuccessMessage('Record loaded for editing ✏️');
            }
        });
    }
    
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            const recordId = modal.dataset.recordId;
            
            if (confirm('Are you sure you want to delete this sleep record?')) {
                sleepData = sleepData.filter(r => r.id != recordId);
                renderSleepRecords();
                updateSleepStats();
                closeModal();
                showSuccessMessage('Sleep record deleted 🗑️');
            }
        });
    }
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Update active navigation link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});