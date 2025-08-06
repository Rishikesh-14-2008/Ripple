// Nutrition App JavaScript
class NutritionApp {
    constructor() {
        this.foods = [];
        this.categories = [];
        this.filteredFoods = [];
        this.currentFilter = 'all';
        this.currentSort = 'name';
        this.currentFood = null;
        this.servingSize = 1;
        this.targetMeal = null;
        this.favoriteIds = new Set(); // Track favorite food IDs
        
        // Meal tracking
        this.meals = {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: []
        };
        
        // Daily goals
        this.dailyGoals = {
            calories: 2200,
            protein: 55,
            carbs: 275,
            fat: 73
        };
        
        // Current totals
        this.dailyTotals = {
            calories: 1847,
            protein: 37,
            carbs: 198,
            fat: 65
        };
        
        this.init();
    }

    init() {
        this.loadData();
        this.loadInitialMeals();
        this.loadFavorites();
        this.setupEventListeners();
        this.animateStats();
        this.animateProgressBars();
        this.createParticles();
        this.updateDailyGoals();
    }

    loadData() {
        // Sample food data
        this.foods = [
            {
                id: 1,
                name: 'Avocado',
                emoji: '🥑',
                description: 'Rich in healthy fats and fiber',
                calories: 160,
                protein: 2,
                carbs: 9,
                fat: 15,
                fiber: 7,
                category: 'fruits',
                tags: ['superfoods', 'high-fat'],
                benefits: ['Heart health', 'Rich in potassium', 'Healthy monounsaturated fats']
            },
            {
                id: 2,
                name: 'Salmon',
                emoji: '🐟',
                description: 'Excellent source of omega-3 fatty acids',
                calories: 208,
                protein: 22,
                carbs: 0,
                fat: 12,
                fiber: 0,
                category: 'proteins',
                tags: ['high-protein', 'superfoods'],
                benefits: ['Omega-3 fatty acids', 'High quality protein', 'Brain health']
            },
            {
                id: 3,
                name: 'Quinoa',
                emoji: '🌾',
                description: 'Complete protein grain',
                calories: 222,
                protein: 8,
                carbs: 39,
                fat: 4,
                fiber: 5,
                category: 'grains',
                tags: ['high-protein', 'superfoods'],
                benefits: ['Complete protein', 'High in fiber', 'Gluten-free']
            },
            {
                id: 4,
                name: 'Spinach',
                emoji: '🥬',
                description: 'Nutrient-dense leafy green',
                calories: 23,
                protein: 3,
                carbs: 4,
                fat: 0,
                fiber: 2,
                category: 'vegetables',
                tags: ['low-calorie', 'superfoods'],
                benefits: ['High in iron', 'Rich in vitamins', 'Antioxidants']
            },
            {
                id: 5,
                name: 'Greek Yogurt',
                emoji: '🥛',
                description: 'High protein dairy option',
                calories: 100,
                protein: 17,
                carbs: 6,
                fat: 0,
                fiber: 0,
                category: 'dairy',
                tags: ['high-protein', 'low-calorie'],
                benefits: ['Probiotics', 'High protein', 'Calcium']
            },
            {
                id: 6,
                name: 'Blueberries',
                emoji: '🫐',
                description: 'Antioxidant-rich superfruit',
                calories: 84,
                protein: 1,
                carbs: 21,
                fat: 0,
                fiber: 4,
                category: 'fruits',
                tags: ['low-calorie', 'superfoods'],
                benefits: ['Antioxidants', 'Brain health', 'Anti-inflammatory']
            },
            {
                id: 7,
                name: 'Chicken Breast',
                emoji: '🍗',
                description: 'Lean protein source',
                calories: 165,
                protein: 31,
                carbs: 0,
                fat: 4,
                fiber: 0,
                category: 'proteins',
                tags: ['high-protein', 'low-calorie'],
                benefits: ['Lean protein', 'B vitamins', 'Selenium']
            },
            {
                id: 8,
                name: 'Sweet Potato',
                emoji: '🍠',
                description: 'Nutrient-rich complex carb',
                calories: 112,
                protein: 2,
                carbs: 26,
                fat: 0,
                fiber: 4,
                category: 'vegetables',
                tags: ['superfoods'],
                benefits: ['Beta-carotene', 'Complex carbs', 'Potassium']
            },
            {
                id: 9,
                name: 'Oatmeal',
                emoji: '🥣',
                description: 'Fiber-rich whole grain',
                calories: 245,
                protein: 6,
                carbs: 45,
                fat: 4,
                fiber: 8,
                category: 'grains',
                tags: ['superfoods'],
                benefits: ['High fiber', 'Heart healthy', 'Sustained energy']
            },
            {
                id: 10,
                name: 'Banana',
                emoji: '🍌',
                description: 'Potassium-rich energy fruit',
                calories: 157,
                protein: 1,
                carbs: 27,
                fat: 0,
                fiber: 3,
                category: 'fruits',
                tags: [],
                benefits: ['Potassium', 'Natural sugars', 'B vitamins']
            },
            {
                id: 11,
                name: 'Mixed Nuts',
                emoji: '🥜',
                description: 'Healthy fats and protein',
                calories: 168,
                protein: 5,
                carbs: 6,
                fat: 15,
                fiber: 3,
                category: 'proteins',
                tags: ['high-fat'],
                benefits: ['Healthy fats', 'Protein', 'Vitamin E']
            },
            {
                id: 12,
                name: 'Broccoli',
                emoji: '🥦',
                description: 'Vitamin-packed vegetable',
                calories: 55,
                protein: 4,
                carbs: 11,
                fat: 1,
                fiber: 5,
                category: 'vegetables',
                tags: ['low-calorie', 'superfoods'],
                benefits: ['Vitamin C', 'Fiber', 'Antioxidants']
            }
        ];

        // Sample categories (including favorites)
        this.categories = [
            {
                name: 'My Favorites',
                emoji: '❤️',
                description: 'Your saved favorite foods for quick access',
                count: this.favoriteIds.size,
                filter: 'favorites'
            },
            {
                name: 'Fruits',
                emoji: '🍎',
                description: 'Fresh fruits packed with vitamins and antioxidants',
                count: this.foods.filter(f => f.category === 'fruits').length,
                filter: 'fruits'
            },
            {
                name: 'Vegetables',
                emoji: '🥬',
                description: 'Nutrient-dense vegetables for optimal health',
                count: this.foods.filter(f => f.category === 'vegetables').length,
                filter: 'vegetables'
            },
            {
                name: 'Proteins',
                emoji: '🍗',
                description: 'High-quality protein sources for muscle health',
                count: this.foods.filter(f => f.category === 'proteins').length,
                filter: 'proteins'
            },
            {
                name: 'Grains',
                emoji: '🌾',
                description: 'Whole grains for sustained energy',
                count: this.foods.filter(f => f.category === 'grains').length,
                filter: 'grains'
            },
            {
                name: 'Dairy',
                emoji: '🥛',
                description: 'Calcium-rich dairy products',
                count: this.foods.filter(f => f.category === 'dairy').length,
                filter: 'dairy'
            }
        ];

        this.filteredFoods = [...this.foods];
        this.renderCategories();
        this.renderFoods();
    }

    loadInitialMeals() {
        // Initialize with some default meals
        this.meals = {
            breakfast: [
                { id: 9, name: 'Oatmeal', emoji: '🥣', calories: 245, servings: 1 },
                { id: 5, name: 'Greek yogurt', emoji: '🥛', calories: 142, servings: 1.4 }
            ],
            lunch: [
                { id: 3, name: 'Quinoa salad', emoji: '🥗', calories: 334, servings: 1.5 },
                { id: 7, name: 'Grilled chicken', emoji: '🍗', calories: 189, servings: 1.1 }
            ],
            dinner: [
                { id: 2, name: 'Baked salmon', emoji: '🐟', calories: 367, servings: 1.8 },
                { id: 12, name: 'Steamed vegetables', emoji: '🥦', calories: 245, servings: 4.5 }
            ],
            snacks: [
                { id: 11, name: 'Mixed nuts', emoji: '🥜', calories: 168, servings: 1 },
                { id: 10, name: 'Banana', emoji: '🍌', calories: 157, servings: 1 }
            ]
        };
        
        this.renderMeals();
    }

    loadFavorites() {
        // Load favorites from localStorage (simulated with some default favorites)
        const savedFavorites = JSON.parse(localStorage.getItem('nutritionFavorites') || '[]');
        this.favoriteIds = new Set(savedFavorites);
        
        // If no saved favorites, add some defaults
        if (this.favoriteIds.size === 0) {
            this.favoriteIds.add(1); // Avocado
            this.favoriteIds.add(6); // Blueberries
            this.favoriteIds.add(2); // Salmon
            this.saveFavorites();
        }
    }

    saveFavorites() {
        localStorage.setItem('nutritionFavorites', JSON.stringify([...this.favoriteIds]));
        this.updateFavoritesCount();
    }

    updateFavoritesCount() {
        // Update the favorites category count
        const favoritesCategory = this.categories.find(c => c.filter === 'favorites');
        if (favoritesCategory) {
            favoritesCategory.count = this.favoriteIds.size;
            this.renderCategories();
        }
    }

    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.filterFoods();
            });
        });

        // Search input
        const searchInput = document.getElementById('foodSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchFoods(e.target.value);
            });
        }

        // Sort select
        const sortSelect = document.getElementById('sortFoods');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.sortFoods();
            });
        }

        // Modal controls
        this.setupModalControls();
    }

    setupModalControls() {
        const modal = document.getElementById('foodModal');
        const addFoodModal = document.getElementById('addFoodModal');
        const closeBtn = document.querySelector('.modal-close');
        const decreaseBtn = document.getElementById('decreaseServing');
        const increaseBtn = document.getElementById('increaseServing');
        const addToMealBtn = document.getElementById('addToMealBtn');
        const favoriteBtn = document.getElementById('favoriteBtn');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        if (addFoodModal) {
            addFoodModal.addEventListener('click', (e) => {
                if (e.target === addFoodModal) {
                    this.closeAddFoodModal();
                }
            });
        }

        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => {
                if (this.servingSize > 0.5) {
                    this.servingSize -= 0.5;
                    this.updateModalNutrition();
                }
            });
        }

        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => {
                this.servingSize += 0.5;
                this.updateModalNutrition();
            });
        }

        if (addToMealBtn) {
            addToMealBtn.addEventListener('click', () => {
                this.addToMeal();
            });
        }

        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', () => {
                this.toggleFavorite();
            });
        }
    }

    renderCategories() {
        const container = document.getElementById('categoriesGrid');
        if (!container) return;

        container.innerHTML = this.categories.map(category => `
            <div class="category-card" onclick="nutritionApp.filterByCategory('${category.filter}')">
                <div class="category-icon">${category.emoji}</div>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <span class="item-count">${category.count} items</span>
            </div>
        `).join('');
    }

    renderFoods() {
        const container = document.getElementById('foodGrid');
        if (!container) return;

        container.innerHTML = this.filteredFoods.map(food => {
            const isFavorite = this.favoriteIds.has(food.id);
            return `
                <div class="food-card ${isFavorite ? 'is-favorite' : ''}" onclick="nutritionApp.showFoodDetails(${food.id})">
                    <div class="food-image">${food.emoji}</div>
                    <div class="food-info">
                        <div class="food-header">
                            <h3 class="food-name">${food.name}</h3>
                            ${isFavorite ? '<span class="favorite-indicator">❤️</span>' : ''}
                        </div>
                        <p class="food-description">${food.description}</p>
                        <div class="nutrition-info">
                            <div class="nutrition-item">
                                <span class="nutrition-label">Calories</span>
                                <span class="nutrition-value">${food.calories}</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Protein</span>
                                <span class="nutrition-value">${food.protein}g</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Carbs</span>
                                <span class="nutrition-value">${food.carbs}g</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Fat</span>
                                <span class="nutrition-value">${food.fat}g</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderMeals() {
        Object.keys(this.meals).forEach(mealType => {
            const container = document.getElementById(`${mealType}Items`);
            const caloriesContainer = document.getElementById(`${mealType}Calories`);
            
            if (container) {
                const mealItems = this.meals[mealType];
                container.innerHTML = mealItems.map(item => `
                    <div class="meal-item">
                        <span class="item-emoji">${item.emoji}</span>
                        <span class="item-name">${item.name}</span>
                        <span class="item-calories">${Math.round(item.calories * item.servings)} kcal</span>
                        <button class="remove-item" onclick="nutritionApp.removeFromMeal('${mealType}', ${item.id})" title="Remove item">×</button>
                    </div>
                `).join('');
            }
            
            if (caloriesContainer) {
                const totalCalories = this.meals[mealType].reduce((sum, item) => 
                    sum + (item.calories * item.servings), 0);
                caloriesContainer.textContent = `${Math.round(totalCalories)} kcal`;
            }
        });
        
        this.updateDailyTotals();
    }

    updateDailyTotals() {
        // Reset totals
        this.dailyTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
        
        // Calculate totals from meals
        Object.values(this.meals).forEach(mealItems => {
            mealItems.forEach(item => {
                const food = this.foods.find(f => f.id === item.id);
                if (food) {
                    this.dailyTotals.calories += food.calories * item.servings;
                    this.dailyTotals.protein += food.protein * item.servings;
                    this.dailyTotals.carbs += food.carbs * item.servings;
                    this.dailyTotals.fat += food.fat * item.servings;
                }
            });
        });
        
        this.updateDailyGoals();
    }

    updateDailyGoals() {
        // Update calories
        const caloriePercentage = Math.round((this.dailyTotals.calories / this.dailyGoals.calories) * 100);
        document.getElementById('caloriePercentage').textContent = `${caloriePercentage}%`;
        document.getElementById('currentCalories').textContent = `${Math.round(this.dailyTotals.calories)} kcal`;
        document.getElementById('remainingCalories').textContent = `${Math.max(0, Math.round(this.dailyGoals.calories - this.dailyTotals.calories))} left`;
        document.getElementById('calorieProgress').style.width = `${Math.min(100, caloriePercentage)}%`;

        // Update protein
        const proteinPercentage = Math.round((this.dailyTotals.protein / this.dailyGoals.protein) * 100);
        document.getElementById('proteinPercentage').textContent = `${proteinPercentage}%`;
        document.getElementById('currentProtein').textContent = `${Math.round(this.dailyTotals.protein)}g`;
        document.getElementById('remainingProtein').textContent = `${Math.max(0, Math.round(this.dailyGoals.protein - this.dailyTotals.protein))}g left`;
        document.getElementById('proteinProgress').style.width = `${Math.min(100, proteinPercentage)}%`;

        // Update carbs
        const carbsPercentage = Math.round((this.dailyTotals.carbs / this.dailyGoals.carbs) * 100);
        document.getElementById('carbsPercentage').textContent = `${carbsPercentage}%`;
        document.getElementById('currentCarbs').textContent = `${Math.round(this.dailyTotals.carbs)}g`;
        document.getElementById('remainingCarbs').textContent = `${Math.max(0, Math.round(this.dailyGoals.carbs - this.dailyTotals.carbs))}g left`;
        document.getElementById('carbsProgress').style.width = `${Math.min(100, carbsPercentage)}%`;

        // Update fats
        const fatsPercentage = Math.round((this.dailyTotals.fat / this.dailyGoals.fat) * 100);
        document.getElementById('fatsPercentage').textContent = `${fatsPercentage}%`;
        document.getElementById('currentFats').textContent = `${Math.round(this.dailyTotals.fat)}g`;
        document.getElementById('remainingFats').textContent = `${Math.max(0, Math.round(this.dailyGoals.fat - this.dailyTotals.fat))}g left`;
        document.getElementById('fatsProgress').style.width = `${Math.min(100, fatsPercentage)}%`;
    }

    filterFoods() {
        if (this.currentFilter === 'all') {
            this.filteredFoods = [...this.foods];
        } else if (this.currentFilter === 'favorites') {
            this.filteredFoods = this.foods.filter(food => this.favoriteIds.has(food.id));
        } else {
            this.filteredFoods = this.foods.filter(food => 
                food.tags.includes(this.currentFilter)
            );
        }
        this.sortFoods();
        this.renderFoods();
    }

    filterByCategory(categoryFilter) {
        // Reset active filter button
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        if (categoryFilter === 'favorites') {
            this.currentFilter = 'favorites';
            this.filteredFoods = this.foods.filter(food => this.favoriteIds.has(food.id));
            // Activate favorites filter button
            const favBtn = document.querySelector('.filter-btn[data-filter="favorites"]');
            if (favBtn) favBtn.classList.add('active');
        } else {
            this.currentFilter = categoryFilter;
            this.filteredFoods = this.foods.filter(food => 
                food.category === categoryFilter
            );
            // Activate all foods button as default
            const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
            if (allBtn) allBtn.classList.add('active');
        }
        
        this.renderFoods();
    }

    searchFoods(query) {
        const searchTerm = query.toLowerCase();
        this.filteredFoods = this.foods.filter(food =>
            food.name.toLowerCase().includes(searchTerm) ||
            food.description.toLowerCase().includes(searchTerm) ||
            food.category.toLowerCase().includes(searchTerm)
        );
        this.renderFoods();
    }

    sortFoods() {
        switch (this.currentSort) {
            case 'name':
                this.filteredFoods.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'calories-low':
                this.filteredFoods.sort((a, b) => a.calories - b.calories);
                break;
            case 'calories-high':
                this.filteredFoods.sort((a, b) => b.calories - a.calories);
                break;
            case 'protein-high':
                this.filteredFoods.sort((a, b) => b.protein - a.protein);
                break;
            case 'carbs-low':
                this.filteredFoods.sort((a, b) => a.carbs - b.carbs);
                break;
        }
        this.renderFoods();
    }

    showFoodDetails(foodId) {
        this.currentFood = this.foods.find(f => f.id === foodId);
        if (!this.currentFood) return;

        this.servingSize = 1;
        const modal = document.getElementById('foodModal');
        const title = document.getElementById('modalFoodTitle');
        const visual = document.getElementById('modalFoodVisual');

        if (title) title.textContent = this.currentFood.name;
        if (visual) visual.innerHTML = `<div style="font-size: 5rem;">${this.currentFood.emoji}</div>`;

        this.updateModalNutrition();
        this.updateModalBenefits();
        this.updateFavoriteButton();

        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    updateModalNutrition() {
        const container = document.getElementById('modalNutritionGrid');
        const servingAmount = document.getElementById('servingAmount');

        if (servingAmount) {
            servingAmount.textContent = this.servingSize;
        }

        if (container && this.currentFood) {
            const nutrition = [
                { label: 'Calories', value: Math.round(this.currentFood.calories * this.servingSize), unit: '' },
                { label: 'Protein', value: Math.round(this.currentFood.protein * this.servingSize * 10) / 10, unit: 'g' },
                { label: 'Carbs', value: Math.round(this.currentFood.carbs * this.servingSize * 10) / 10, unit: 'g' },
                { label: 'Fat', value: Math.round(this.currentFood.fat * this.servingSize * 10) / 10, unit: 'g' },
                { label: 'Fiber', value: Math.round(this.currentFood.fiber * this.servingSize * 10) / 10, unit: 'g' }
            ];

            container.innerHTML = nutrition.map(item => `
                <div class="modal-nutrition-item">
                    <div class="modal-nutrition-value">${item.value}${item.unit}</div>
                    <div class="modal-nutrition-label">${item.label}</div>
                </div>
            `).join('');
        }
    }

    updateModalBenefits() {
        const container = document.getElementById('modalBenefits');
        if (container && this.currentFood) {
            container.innerHTML = `
                <h4 style="margin-bottom: 1rem; color: white;">Health Benefits:</h4>
                <ul style="list-style: none; padding: 0;">
                    ${this.currentFood.benefits.map(benefit => `
                        <li style="padding: 0.25rem 0; color: rgba(255,255,255,0.9);">
                            ✓ ${benefit}
                        </li>
                    `).join('')}
                </ul>
            `;
        }
    }

    updateFavoriteButton() {
        const favoriteIcon = document.getElementById('favoriteIcon');
        const favoriteText = document.getElementById('favoriteText');
        
        if (this.currentFood && favoriteIcon && favoriteText) {
            const isFavorite = this.favoriteIds.has(this.currentFood.id);
            favoriteIcon.textContent = isFavorite ? '💔' : '❤️';
            favoriteText.textContent = isFavorite ? 'Unfavorite' : 'Favorite';
        }
    }

    closeModal() {
        const modal = document.getElementById('foodModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    addToMeal() {
        if (this.currentFood && this.targetMeal) {
            const newItem = {
                id: this.currentFood.id,
                name: this.currentFood.name,
                emoji: this.currentFood.emoji,
                calories: this.currentFood.calories,
                servings: this.servingSize
            };
            
            // Check if item already exists in meal
            const existingItemIndex = this.meals[this.targetMeal].findIndex(item => item.id === this.currentFood.id);
            
            if (existingItemIndex >= 0) {
                // Update existing item servings
                this.meals[this.targetMeal][existingItemIndex].servings += this.servingSize;
            } else {
                // Add new item
                this.meals[this.targetMeal].push(newItem);
            }
            
            this.renderMeals();
            this.closeModal();
            this.closeAddFoodModal();
            
            // Show success message
            this.showNotification(`Added ${this.servingSize} serving(s) of ${this.currentFood.name} to ${this.targetMeal}!`);
        } else if (this.currentFood) {
            // If no target meal is set, show meal selection
            this.showMealSelection();
        }
    }

    showMealSelection() {
        const mealOptions = ['breakfast', 'lunch', 'dinner', 'snacks'];
        const buttons = mealOptions.map(meal => 
            `<button class="btn btn-primary" onclick="nutritionApp.selectMealAndAdd('${meal}')" style="margin: 0.5rem;">
                ${meal.charAt(0).toUpperCase() + meal.slice(1)}
            </button>`
        ).join('');
        
        const modal = document.getElementById('foodModal');
        const footer = document.querySelector('#foodModal .modal-footer');
        
        if (footer) {
            footer.innerHTML = `
                <div style="width: 100%;">
                    <h4 style="margin-bottom: 1rem; color: white; text-align: center;">Select a meal:</h4>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
                        ${buttons}
                    </div>
                </div>
            `;
        }
    }

    selectMealAndAdd(mealType) {
        this.targetMeal = mealType;
        this.addToMeal();
    }

    removeFromMeal(mealType, foodId) {
        const itemIndex = this.meals[mealType].findIndex(item => item.id === foodId);
        if (itemIndex >= 0) {
            const itemName = this.meals[mealType][itemIndex].name;
            this.meals[mealType].splice(itemIndex, 1);
            this.renderMeals();
            this.showNotification(`Removed ${itemName} from ${mealType}!`);
        }
    }

    showAddFoodDialog(mealType) {
        this.targetMeal = mealType;
        const modal = document.getElementById('addFoodModal');
        const title = document.getElementById('targetMealTitle');
        const grid = document.getElementById('foodSelectionGrid');
        
        if (title) {
            title.textContent = mealType.charAt(0).toUpperCase() + mealType.slice(1);
        }
        
        if (grid) {
            grid.innerHTML = this.foods.map(food => {
                const isFavorite = this.favoriteIds.has(food.id);
                return `
                    <div class="food-selection-item ${isFavorite ? 'is-favorite' : ''}" onclick="nutritionApp.selectFoodForMeal(${food.id})">
                        <div class="food-selection-emoji">${food.emoji}</div>
                        <div class="food-selection-info">
                            <div class="food-selection-name">
                                ${food.name}
                                ${isFavorite ? '<span class="favorite-indicator">❤️</span>' : ''}
                            </div>
                            <div class="food-selection-calories">${food.calories} kcal</div>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    selectFoodForMeal(foodId) {
        this.currentFood = this.foods.find(f => f.id === foodId);
        this.servingSize = 1;
        this.addToMeal();
    }

    closeAddFoodModal() {
        const modal = document.getElementById('addFoodModal');
        if (modal) {
            modal.style.display = 'none';
            if (!document.getElementById('foodModal').style.display || document.getElementById('foodModal').style.display === 'none') {
                document.body.style.overflow = 'auto';
            }
        }
    }

    toggleFavorite() {
        if (this.currentFood) {
            const foodId = this.currentFood.id;
            const wasFavorite = this.favoriteIds.has(foodId);
            
            if (wasFavorite) {
                this.favoriteIds.delete(foodId);
                this.showNotification(`${this.currentFood.name} removed from favorites!`);
            } else {
                this.favoriteIds.add(foodId);
                this.showNotification(`${this.currentFood.name} added to favorites!`);
            }
            
            this.saveFavorites();
            this.updateFavoriteButton();
            this.renderFoods(); // Re-render to update favorite indicators
        }
    }

    showNotification(message) {
        // Create and show a notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #4ade80, #22c55e);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(74, 222, 128, 0.3);
            z-index: 10000;
            font-weight: 500;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current);
            }, 30);
        });
    }

    animateProgressBars() {
        setTimeout(() => {
            const progressBars = document.querySelectorAll('.progress-bar, .progress-fill');
            progressBars.forEach(bar => {
                const progress = bar.dataset.progress;
                if (progress) {
                    bar.style.width = progress + '%';
                }
            });
        }, 500);
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 4 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = 'rgba(255, 255, 255, 0.1)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `float ${Math.random() * 10 + 10}s infinite linear`;
            particle.style.animationDelay = Math.random() * 10 + 's';
            
            particlesContainer.appendChild(particle);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.nutritionApp = new NutritionApp();
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add click effects to cards
    const cards = document.querySelectorAll('.stat-card, .category-card, .food-card, .goal-card, .meal-card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add notification animations and ripple effect CSS
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(additionalStyles);