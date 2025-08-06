// Workout data
const workouts = [
    {
        id: 1,
        title: "Morning Cardio Blast",
        description: "Energizing cardio workout to start your day with high-energy exercises",
        category: "cardio",
        difficulty: "intermediate",
        duration: 20,
        calories: 180,
        equipment: "None",
        icon: "🏃‍♂️",
        exercises: [
            { name: "Jumping Jacks", duration: "45s", instruction: "Jump with feet apart while raising arms overhead" },
            { name: "High Knees", duration: "30s", instruction: "Run in place lifting knees to hip level" },
            { name: "Burpees", duration: "45s", instruction: "Drop to plank, jump feet to hands, jump up with arms overhead" },
            { name: "Mountain Climbers", duration: "30s", instruction: "Plank position, alternate bringing knees to chest" },
            { name: "Rest", duration: "60s", instruction: "Take a well-deserved break and hydrate" },
            { name: "Squat Jumps", duration: "45s", instruction: "Squat down then explode up with arms overhead" },
            { name: "Push-ups", duration: "30s", instruction: "Lower chest to ground, push back up with control" },
            { name: "Cool Down Stretch", duration: "120s", instruction: "Gentle stretching to relax your muscles" }
        ]
    },
    {
        id: 2,
        title: "Strength Builder Pro",
        description: "Build muscle and increase strength with targeted resistance exercises",
        category: "strength",
        difficulty: "advanced",
        duration: 35,
        calories: 220,
        equipment: "Dumbbells",
        icon: "💪",
        exercises: [
            { name: "Dumbbell Squats", duration: "60s", instruction: "Hold dumbbells at shoulders, squat down keeping chest up" },
            { name: "Push-up Variations", duration: "45s", instruction: "Mix regular, wide, and diamond push-ups" },
            { name: "Dumbbell Rows", duration: "60s", instruction: "Bend forward, pull dumbbells to your ribs" },
            { name: "Lunges", duration: "45s", instruction: "Step forward, lower back knee toward ground" },
            { name: "Rest", duration: "90s", instruction: "Rest and prepare for the next set" },
            { name: "Shoulder Press", duration: "60s", instruction: "Press dumbbells overhead from shoulder level" },
            { name: "Deadlifts", duration: "45s", instruction: "Hinge at hips, lower dumbbells with straight back" }
        ]
    },
    {
        id: 3,
        title: "Zen Flow Yoga",
        description: "Peaceful yoga flow to improve flexibility and find inner calm",
        category: "yoga",
        difficulty: "beginner",
        duration: 25,
        calories: 85,
        equipment: "Yoga Mat",
        icon: "🧘‍♀️",
        exercises: [
            { name: "Sun Salutation A", duration: "120s", instruction: "Flow through mountain, forward fold, chaturanga, upward dog, downward dog" },
            { name: "Warrior I", duration: "60s", instruction: "Step one foot back, arms up, hold strong stance" },
            { name: "Tree Pose", duration: "45s", instruction: "Balance on one foot, other foot on inner thigh" },
            { name: "Downward Dog", duration: "90s", instruction: "Hands and feet on ground, create inverted V shape" },
            { name: "Child's Pose", duration: "60s", instruction: "Kneel, sit back on heels, arms extended forward" },
            { name: "Cobra Pose", duration: "45s", instruction: "Lie face down, lift chest using back muscles" },
            { name: "Final Relaxation", duration: "180s", instruction: "Lie flat, completely relax all muscles" }
        ]
    },
    {
        id: 4,
        title: "HIIT Power Session",
        description: "High-intensity interval training for maximum calorie burn",
        category: "hiit",
        difficulty: "advanced",
        duration: 18,
        calories: 240,
        equipment: "None",
        icon: "⚡",
        exercises: [
            { name: "Burpee Blaster", duration: "20s", instruction: "Fast burpees with maximum intensity" },
            { name: "Rest", duration: "10s", instruction: "Brief recovery period" },
            { name: "Jump Squats", duration: "20s", instruction: "Explosive squat jumps as fast as possible" },
            { name: "Rest", duration: "10s", instruction: "Brief recovery period" },
            { name: "Push-up Power", duration: "20s", instruction: "Fast push-ups maintaining good form" },
            { name: "Rest", duration: "10s", instruction: "Brief recovery period" },
            { name: "High Knees Sprint", duration: "20s", instruction: "Sprint in place with maximum knee lift" },
            { name: "Long Rest", duration: "60s", instruction: "Recover before next round" }
        ]
    },
    {
        id: 5,
        title: "Dance Party Workout",
        description: "Fun dance moves that'll get you sweating and smiling",
        category: "dance",
        difficulty: "beginner",
        duration: 30,
        calories: 200,
        equipment: "None",
        icon: "💃",
        exercises: [
            { name: "Warm-up Groove", duration: "120s", instruction: "Easy dance moves to warm up your body" },
            { name: "Hip Hop Basics", duration: "180s", instruction: "Learn basic hip hop steps and combinations" },
            { name: "Latin Dance", duration: "180s", instruction: "Salsa and bachata inspired movements" },
            { name: "Freestyle Fun", duration: "240s", instruction: "Dance however feels good to your favorite songs" },
            { name: "Cool Down Dance", duration: "120s", instruction: "Slower movements to bring heart rate down" }
        ]
    },
    {
        id: 6,
        title: "Soccer Skills Training",
        description: "Improve your soccer skills with drills and conditioning",
        category: "sports",
        difficulty: "intermediate",
        duration: 40,
        calories: 280,
        equipment: "Soccer Ball",
        icon: "⚽",
        exercises: [
            { name: "Ball Control Drills", duration: "300s", instruction: "Practice juggling and close control touches" },
            { name: "Agility Ladder", duration: "180s", instruction: "Quick feet exercises for better footwork" },
            { name: "Shooting Practice", duration: "240s", instruction: "Practice shooting technique and accuracy" },
            { name: "Passing Accuracy", duration: "180s", instruction: "Short and long passing against a wall" },
            { name: "Sprint Intervals", duration: "300s", instruction: "Sprint and jog intervals to build endurance" },
            { name: "Cool Down Stretch", duration: "180s", instruction: "Stretch major muscle groups used in soccer" }
        ]
    }
];

let currentFilter = 'all';
let currentWorkouts = [...workouts];
let workoutTimer = null;
let currentExerciseIndex = 0;
let currentWorkout = null;
let timeRemaining = 0;
let isPaused = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    populateWorkoutGrid();
    updateStats();
    addEventListeners();
    
    // Add welcome animation
    setTimeout(() => {
        showNotification("Welcome to your workout hub! 💪", "success");
    }, 1000);
});

// Populate workout grid
function populateWorkoutGrid() {
    const grid = document.getElementById('workoutGrid');
    
    if (currentWorkouts.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>No workouts found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button onclick="showAllWorkouts()">Show All Workouts</button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    
    currentWorkouts.forEach((workout, index) => {
        const card = createWorkoutCard(workout, index);
        grid.appendChild(card);
    });
}

// Create workout card element
function createWorkoutCard(workout, index) {
    const card = document.createElement('div');
    card.className = 'workout-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="workout-image">
            <span>${workout.icon}</span>
        </div>
        <div class="workout-info">
            <h3 class="workout-title">${workout.title}</h3>
            <p class="workout-description">${workout.description}</p>
            <div class="workout-meta">
                <div class="meta-item">
                    <span>⏱️</span>
                    <span>${workout.duration} min</span>
                </div>
                <div class="meta-item">
                    <span>🔥</span>
                    <span>~${workout.calories} cal</span>
                </div>
                <div class="difficulty-badge difficulty-${workout.difficulty}">
                    ${workout.difficulty}
                </div>
            </div>
            <div class="workout-actions">
                <button class="action-btn start-btn" onclick="openWorkoutModal(${workout.id})">
                    🚀 Quick Start
                </button>
                <button class="action-btn save-btn" onclick="saveWorkoutForLater(${workout.id})">
                    💾 Save
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter workouts by category
function filterWorkouts(category) {
    currentFilter = category;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the correct button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.textContent.toLowerCase().includes(category) || 
            (category === 'all' && btn.textContent === 'All Workouts')) {
            btn.classList.add('active');
        }
    });
    
    if (category === 'all') {
        currentWorkouts = [...workouts];
    } else {
        currentWorkouts = workouts.filter(workout => 
            workout.category === category || workout.difficulty === category
        );
    }
    
    animateGridChange();
    populateWorkoutGrid();
}

// Show all workouts
function showAllWorkouts() {
    filterWorkouts('all');
    
    // Reset search
    document.getElementById('workoutSearch').value = '';
    
    // Reset active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn').classList.add('active');
}

// Search workouts
function searchWorkouts() {
    const searchTerm = document.getElementById('workoutSearch').value.toLowerCase();
    
    if (searchTerm === '') {
        currentWorkouts = [...workouts];
    } else {
        currentWorkouts = workouts.filter(workout =>
            workout.title.toLowerCase().includes(searchTerm) ||
            workout.description.toLowerCase().includes(searchTerm) ||
            workout.category.toLowerCase().includes(searchTerm) ||
            workout.difficulty.toLowerCase().includes(searchTerm)
        );
    }
    
    animateGridChange();
    populateWorkoutGrid();
}

// Sort workouts
function sortWorkouts() {
    const sortBy = document.getElementById('sortWorkouts').value;
    
    currentWorkouts.sort((a, b) => {
        switch(sortBy) {
            case 'name':
                return a.title.localeCompare(b.title);
            case 'duration':
                return a.duration - b.duration;
            case 'difficulty':
                const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
                return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
            case 'popular':
                // Simulate popularity by calories burned
                return b.calories - a.calories;
            default:
                return 0;
        }
    });
    
    animateGridChange();
    populateWorkoutGrid();
}

// Animate grid change
function animateGridChange() {
    const grid = document.getElementById('workoutGrid');
    grid.style.opacity = '0.7';
    grid.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        grid.style.opacity = '1';
        grid.style.transform = 'scale(1)';
    }, 200);
}

// Open workout modal
function openWorkoutModal(workoutId) {
    const workout = workouts.find(w => w.id === workoutId);
    if (!workout) return;
    
    currentWorkout = workout;
    
    // Populate modal content
    document.getElementById('modalWorkoutTitle').textContent = `${workout.icon} ${workout.title}`;
    document.getElementById('modalDuration').textContent = `${workout.duration} minutes`;
    document.getElementById('modalDifficulty').textContent = workout.difficulty;
    document.getElementById('modalEquipment').textContent = workout.equipment;
    document.getElementById('modalCalories').textContent = `~${workout.calories} cal`;
    document.getElementById('modalDescription').textContent = workout.description;
    
    // Populate exercises
    const exerciseList = document.getElementById('modalExercises');
    exerciseList.innerHTML = '';
    
    workout.exercises.forEach(exercise => {
        const exerciseDiv = document.createElement('div');
        exerciseDiv.className = 'exercise-item';
        exerciseDiv.innerHTML = `
            <div class="exercise-name">${exercise.name}</div>
            <div class="exercise-duration">${exercise.duration}</div>
        `;
        exerciseList.appendChild(exerciseDiv);
    });
    
    // Show modal
    document.getElementById('workoutModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close workout modal
function closeWorkoutModal() {
    document.getElementById('workoutModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Save workout for later
function saveWorkoutForLater(workoutId) {
    const workout = workouts.find(w => w.id === workoutId);
    if (!workout) return;
    
    // Simulate saving to localStorage or user account
    showNotification(`"${workout.title}" saved to your favorites! 💾`, "success");
    
    // Add visual feedback
    event.target.style.background = 'linear-gradient(45deg, #4ade80, #22c55e)';
    event.target.style.color = 'white';
    event.target.innerHTML = '✅ Saved';
    
    setTimeout(() => {
        event.target.style.background = '';
        event.target.style.color = '';
        event.target.innerHTML = '💾 Save';
    }, 2000);
}

// Start workout timer
function startWorkout() {
    if (!currentWorkout) return;
    
    closeWorkoutModal();
    
    // Initialize workout timer
    currentExerciseIndex = 0;
    
    // Show timer modal
    document.getElementById('timerModal').style.display = 'block';
    document.getElementById('timerWorkoutTitle').textContent = `${currentWorkout.icon} ${currentWorkout.title}`;
    document.getElementById('totalExercises').textContent = currentWorkout.exercises.length;
    
    startExercise();
    
    showNotification("Workout started! You've got this! 🔥", "success");
}

// Start individual exercise
function startExercise() {
    if (currentExerciseIndex >= currentWorkout.exercises.length) {
        completeWorkout();
        return;
    }
    
    const exercise = currentWorkout.exercises[currentExerciseIndex];
    const duration = parseDuration(exercise.duration);
    
    // Update UI
    document.getElementById('currentExercise').textContent = exercise.name;
    document.getElementById('exerciseInstruction').textContent = exercise.instruction;
    document.getElementById('currentExerciseNum').textContent = currentExerciseIndex + 1;
    
    // Update progress bar
    const progress = ((currentExerciseIndex) / currentWorkout.exercises.length) * 100;
    document.getElementById('workoutProgress').style.width = `${progress}%`;
    
    // Start timer
    timeRemaining = duration;
    updateTimerDisplay();
    startTimer();
}

// Parse duration string to seconds
function parseDuration(durationStr) {
    const minutes = durationStr.includes('m') ? parseInt(durationStr.match(/(\d+)m/)?.[1] || 0) : 0;
    const seconds = parseInt(durationStr.match(/(\d+)s/)?.[1] || 0);
    return (minutes * 60) + seconds;
}

// Start countdown timer
function startTimer() {
    clearInterval(workoutTimer);
    
    workoutTimer = setInterval(() => {
        if (!isPaused) {
            timeRemaining--;
            updateTimerDisplay();
            updateTimerProgress();
            
            if (timeRemaining <= 0) {
                clearInterval(workoutTimer);
                nextExercise();
            }
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    
    document.getElementById('timerMinutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('timerSeconds').textContent = seconds.toString().padStart(2, '0');
}

// Update circular timer progress
function updateTimerProgress() {
    const exercise = currentWorkout.exercises[currentExerciseIndex];
    const totalTime = parseDuration(exercise.duration);
    const progress = (totalTime - timeRemaining) / totalTime;
    const circumference = 2 * Math.PI * 45; // radius = 45
    const offset = circumference - (progress * circumference);
    
    document.getElementById('timerProgress').style.strokeDashoffset = offset;
}

// Move to next exercise
function nextExercise() {
    currentExerciseIndex++;
    
    if (currentExerciseIndex < currentWorkout.exercises.length) {
        // Small break between exercises
        setTimeout(() => {
            startExercise();
        }, 1000);
    } else {
        completeWorkout();
    }
}

// Pause/resume workout
function pauseWorkout() {
    isPaused = !isPaused;
    const pauseBtn = document.getElementById('pauseBtn');
    
    if (isPaused) {
        pauseBtn.textContent = '▶️';
        showNotification("Workout paused", "info");
    } else {
        pauseBtn.textContent = '⏸️';
        showNotification("Workout resumed", "info");
    }
}

// Stop workout
function stopWorkout() {
    clearInterval(workoutTimer);
    closeTimerModal();
    showNotification("Workout stopped. Great effort! 💪", "info");
}

// Complete workout
function completeWorkout() {
    clearInterval(workoutTimer);
    closeTimerModal();
    
    // Show completion celebration
    showCompletionCelebration();
    
    // Update stats
    updateStats();
    
    showNotification(`🎉 Workout completed! You burned ~${currentWorkout.calories} calories!`, "success");
}

// Close timer modal
function closeTimerModal() {
    document.getElementById('timerModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset timer state
    clearInterval(workoutTimer);
    currentExerciseIndex = 0;
    timeRemaining = 0;
    isPaused = false;
    document.getElementById('pauseBtn').textContent = '⏸️';
}

// Show completion celebration
function showCompletionCelebration() {
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9));
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        color: white;
        text-align: center;
        animation: fadeIn 0.5s ease-out;
    `;
    
    celebration.innerHTML = `
        <div style="font-size: 5rem; margin-bottom: 1rem; animation: bounce 1s infinite;">🎉</div>
        <h2 style="font-size: 3rem; margin-bottom: 1rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
            Workout Complete!
        </h2>
        <p style="font-size: 1.5rem; margin-bottom: 2rem; opacity: 0.9;">
            Amazing work! You've earned ${currentWorkout.calories} points!
        </p>
        <button onclick="this.parentElement.remove()" style="
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 1rem 2rem;
            border-radius: 15px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        " onmouseover="this.style.background='rgba(255,255,255,0.3)'" 
           onmouseout="this.style.background='rgba(255,255,255,0.2)'">
            Continue
        </button>
    `;
    
    document.body.appendChild(celebration);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (celebration.parentElement) {
            celebration.remove();
        }
    }, 5000);
}

// Update stats
function updateStats() {
    // Simulate updating user stats
    const totalWorkouts = document.getElementById('totalWorkouts');
    const completedToday = document.getElementById('completedToday');
    const weeklyStreak = document.getElementById('weeklyStreak');
    
    // Animate stat updates
    animateStatUpdate(completedToday, parseInt(completedToday.textContent) + 1);
    
    // Randomly update streak (simulate daily progress)
    if (Math.random() > 0.7) {
        animateStatUpdate(weeklyStreak, parseInt(weeklyStreak.textContent) + 1);
    }
}

// Animate stat number update
function animateStatUpdate(element, newValue) {
    const oldValue = parseInt(element.textContent);
    let current = oldValue;
    const increment = newValue > oldValue ? 1 : -1;
    const duration = 1000;
    const steps = Math.abs(newValue - oldValue);
    const stepDuration = duration / steps;
    
    const animation = setInterval(() => {
        current += increment;
        element.textContent = current;
        element.style.transform = 'scale(1.2)';
        element.style.color = '#4ade80';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = '';
        }, 100);
        
        if (current === newValue) {
            clearInterval(animation);
        }
    }, stepDuration);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'linear-gradient(45deg, #4ade80, #22c55e)',
        error: 'linear-gradient(45deg, #ef4444, #dc2626)',
        info: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
        warning: 'linear-gradient(45deg, #f59e0b, #d97706)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 1500;
        transform: translateX(400px);
        transition: all 0.5s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        max-width: 350px;
        word-wrap: break-word;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Add event listeners
function addEventListeners() {
    // Close modals when clicking outside
    window.onclick = function(event) {
        const workoutModal = document.getElementById('workoutModal');
        const timerModal = document.getElementById('timerModal');
        
        if (event.target === workoutModal) {
            closeWorkoutModal();
        }
        if (event.target === timerModal) {
            // Don't close timer modal by clicking outside (prevent accidental closure)
        }
    };
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Close modals with Escape
        if (e.key === 'Escape') {
            const workoutModal = document.getElementById('workoutModal');
            const timerModal = document.getElementById('timerModal');
            
            if (workoutModal.style.display === 'block') {
                closeWorkoutModal();
            }
            // Timer modal requires explicit stop to prevent accidental closure
        }
        
        // Quick filters with number keys
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    filterWorkouts('all');
                    break;
                case '2':
                    e.preventDefault();
                    filterWorkouts('cardio');
                    break;
                case '3':
                    e.preventDefault();
                    filterWorkouts('strength');
                    break;
                case '4':
                    e.preventDefault();
                    filterWorkouts('yoga');
                    break;
                case '5':
                    e.preventDefault();
                    filterWorkouts('hiit');
                    break;
                case 'f':
                    e.preventDefault();
                    document.getElementById('workoutSearch').focus();
                    break;
            }
        }
        
        // Timer controls
        if (document.getElementById('timerModal').style.display === 'block') {
            if (e.code === 'Space') {
                e.preventDefault();
                pauseWorkout();
            }
        }
    });
    
    // Search input real-time filtering
    let searchTimeout;
    document.getElementById('workoutSearch').addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(searchWorkouts, 300);
    });
    
    // Add hover effects to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px) scale(1)';
        });
    });
}

// Filter by category from category cards
window.filterWorkouts = filterWorkouts;

// Random workout suggestions
function getRandomWorkout() {
    const randomIndex = Math.floor(Math.random() * workouts.length);
    return workouts[randomIndex];
}

// Quick start random workout
function quickStartRandom() {
    const workout = getRandomWorkout();
    openWorkoutModal(workout.id);
    showNotification(`Random workout selected: ${workout.title}! 🎲`, "info");
}

// Simulate daily workout recommendations
function getDailyRecommendation() {
    const today = new Date().getDay();
    const recommendations = {
        0: 'yoga',     // Sunday - Rest day yoga
        1: 'cardio',   // Monday - Start strong with cardio
        2: 'strength', // Tuesday - Strength training
        3: 'hiit',     // Wednesday - HIIT for midweek boost
        4: 'dance',    // Thursday - Fun dance workout
        5: 'sports',   // Friday - Sports training
        6: 'cardio'    // Saturday - Weekend cardio
    };
    
    return recommendations[today] || 'cardio';
}

// Show daily recommendation
function showDailyRecommendation() {
    const recommended = getDailyRecommendation();
    const categoryWorkouts = workouts.filter(w => w.category === recommended);
    const randomWorkout = categoryWorkouts[Math.floor(Math.random() * categoryWorkouts.length)];
    
    if (randomWorkout) {
        setTimeout(() => {
            showNotification(`💡 Today's recommendation: ${randomWorkout.title}`, "info");
        }, 2000);
    }
}

// Placeholder functions for navigation
function showPage(page) {
    console.log(`Navigating to ${page} page`);
}

function openModal(modalType) {
    console.log(`Opening ${modalType} modal`);
}

// Initialize daily recommendation
document.addEventListener('DOMContentLoaded', function() {
    showDailyRecommendation();
});

// Export functions for global access
window.filterWorkouts = filterWorkouts;
window.showAllWorkouts = showAllWorkouts;
window.searchWorkouts = searchWorkouts;
window.sortWorkouts = sortWorkouts;
window.openWorkoutModal = openWorkoutModal;
window.closeWorkoutModal = closeWorkoutModal;
window.saveWorkoutForLater = saveWorkoutForLater;
window.startWorkout = startWorkout;
window.pauseWorkout = pauseWorkout;
window.stopWorkout = stopWorkout;
window.closeTimerModal = closeTimerModal;
window.quickStartRandom = quickStartRandom;