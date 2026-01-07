// Profile Page JavaScript
(function() {
    // Check authentication
    function checkAuth() {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        
        if (!token || !user) {
            alert('Please log in to access your profile');
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
    
    // Initialize profile page
    function initializeProfile() {
        if (!checkAuth()) return;
        
        loadUserProfile();
        setupEventListeners();
        loadVisitedPlaces();
    }
    
    // Load user profile data
    async function loadUserProfile() {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        try {
            const response = await fetch('http://localhost:5000/api/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (response.ok) {
                const user = await response.json();
                
                // Populate form fields
                document.getElementById('name').value = user.name || '';
                document.getElementById('email').value = user.email || '';
                document.getElementById('bio').value = user.bio || '';
                document.getElementById('location').value = user.location || '';
                document.getElementById('interests').value = user.interests || '';
                
                // Set profile picture
                if (user.profilePic) {
                    document.getElementById('profile-pic').style.backgroundImage = `url(${user.profilePic})`;
                }
                
                // Update localStorage with fresh data
                localStorage.setItem('user', JSON.stringify(user));
            } else {
                console.error('Failed to load profile');
            }
        } catch (error) {
            console.error('Error loading profile:', error);
            // Fallback to localStorage
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            document.getElementById('name').value = user.name || '';
            document.getElementById('email').value = user.email || '';
            document.getElementById('bio').value = user.bio || '';
            document.getElementById('location').value = user.location || '';
            document.getElementById('interests').value = user.interests || '';
        }
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Back button - Fixed to work properly
        document.getElementById('back-btn').addEventListener('click', () => {
            // Go back to previous page or home if no history
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = 'index.html';
            }
        });
        
        // Save button
        document.getElementById('save-btn').addEventListener('click', saveProfile);
        
        // Profile picture change
        document.getElementById('change-pic-btn').addEventListener('click', () => {
            document.getElementById('profile-pic-input').click();
        });
        
        document.getElementById('profile-pic-input').addEventListener('change', handleProfilePicChange);
        
        // Add place button
        document.getElementById('add-place-btn').addEventListener('click', () => {
            document.getElementById('add-place-modal').classList.remove('hidden');
        });
        
        // Cancel add place
        document.getElementById('cancel-add-place').addEventListener('click', () => {
            document.getElementById('add-place-modal').classList.add('hidden');
            document.getElementById('add-place-form').reset();
        });
        
        // Add place form
        document.getElementById('add-place-form').addEventListener('submit', handleAddPlace);
        
        // Close modal when clicking outside
        document.getElementById('add-place-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                document.getElementById('add-place-modal').classList.add('hidden');
                document.getElementById('add-place-form').reset();
            }
        });
    }
    
    // Handle profile picture change
    function handleProfilePicChange(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profile-pic').style.backgroundImage = `url(${e.target.result})`;
        };
        reader.readAsDataURL(file);
    }
    
    // Save profile
    async function saveProfile() {
        const saveBtn = document.getElementById('save-btn');
        const originalText = saveBtn.textContent;
        const token = localStorage.getItem('token');
        
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;
        
        try {
            const formData = new FormData(document.getElementById('profile-form'));
            const profileData = {
                name: formData.get('name'),
                bio: formData.get('bio'),
                location: formData.get('location'),
                interests: formData.get('interests')
            };
            
            // Save to backend API
            const response = await fetch('http://localhost:5000/api/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(profileData)
            });
            
            if (response.ok) {
                const updatedUser = await response.json();
                localStorage.setItem('user', JSON.stringify(updatedUser));
                showSuccessMessage('Profile saved successfully!');
            } else {
                const error = await response.json();
                showErrorMessage(error.message || 'Failed to save profile');
            }
            
        } catch (error) {
            console.error('Error saving profile:', error);
            showErrorMessage('Network error. Please try again.');
        } finally {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
        }
    }
    
    // Handle add place
    function handleAddPlace(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const placeData = {
            id: Date.now().toString(),
            name: formData.get('placeName'),
            group: formData.get('groupName'),
            image: formData.get('placeImage') || 'https://via.placeholder.com/64x64?text=Place'
        };
        
        // Save to localStorage (you can extend this to call your backend API)
        let visitedPlaces = JSON.parse(localStorage.getItem('visitedPlaces') || '[]');
        visitedPlaces.push(placeData);
        localStorage.setItem('visitedPlaces', JSON.stringify(visitedPlaces));
        
        // Refresh the list
        loadVisitedPlaces();
        
        // Close modal
        document.getElementById('add-place-modal').classList.add('hidden');
        e.target.reset();
        
        showSuccessMessage('Place added successfully!');
    }
    
    // Load visited places
    function loadVisitedPlaces() {
        const visitedPlaces = JSON.parse(localStorage.getItem('visitedPlaces') || '[]');
        const container = document.getElementById('visited-places-list');
        
        if (visitedPlaces.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 text-gray-500 dark:text-gray-400">
                    <p>No visited places yet.</p>
                    <p class="text-sm">Add your first place above!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = visitedPlaces.map(place => `
            <div class="flex items-center gap-4 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600">
                <div class="w-16 h-16 rounded-lg bg-cover bg-center shrink-0" style="background-image: url(${place.image})"></div>
                <div class="flex-1">
                    <p class="text-gray-800 dark:text-white font-medium">${place.name}</p>
                    <p class="text-gray-500 dark:text-gray-400 text-sm">Group: ${place.group}</p>
                </div>
                <button class="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors delete-place-btn" data-id="${place.id}">
                    <svg class="icon" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                        <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM192,208H64V64H192Z"></path>
                    </svg>
                </button>
            </div>
        `).join('');
        
        // Add delete event listeners
        container.querySelectorAll('.delete-place-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const placeId = e.currentTarget.dataset.id;
                deletePlace(placeId);
            });
        });
    }
    
    // Delete place
    function deletePlace(placeId) {
        if (!confirm('Are you sure you want to delete this place?')) return;
        
        let visitedPlaces = JSON.parse(localStorage.getItem('visitedPlaces') || '[]');
        visitedPlaces = visitedPlaces.filter(place => place.id !== placeId);
        localStorage.setItem('visitedPlaces', JSON.stringify(visitedPlaces));
        
        loadVisitedPlaces();
        showSuccessMessage('Place deleted successfully!');
    }
    
    // Show success message
    function showSuccessMessage(message) {
        showMessage(message, 'success');
    }
    
    // Show error message
    function showErrorMessage(message) {
        showMessage(message, 'error');
    }
    
    // Show message
    function showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
            type === 'success' 
                ? 'bg-green-500 text-white' 
                : 'bg-red-500 text-white'
        }`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 3000);
    }
    
    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', initializeProfile);
})();
