import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Profile() {
  const navigate = useNavigate()
  const { user, updateUser, token } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
    interests: '',
  })
  const [profilePic, setProfilePic] = useState('')
  const [visitedPlaces, setVisitedPlaces] = useState([])
  const [showAddPlaceModal, setShowAddPlaceModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadProfile()
    loadVisitedPlaces()
  }, [])

  const loadProfile = async () => {
    if (!token) return

    try {
      const response = await fetch('/api/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const userData = await response.json()
        setFormData({
          name: userData.name || '',
          email: userData.email || '',
          bio: userData.bio || '',
          location: userData.location || '',
          interests: userData.interests || '',
        })
        setProfilePic(userData.profilePic || '')
        updateUser(userData)
      } else {
        // Fallback to stored user data
        if (user) {
          setFormData({
            name: user.name || '',
            email: user.email || '',
            bio: user.bio || '',
            location: user.location || '',
            interests: user.interests || '',
          })
          setProfilePic(user.profilePic || '')
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error)
      if (user) {
        setFormData({
          name: user.name || '',
          email: user.email || '',
          bio: user.bio || '',
          location: user.location || '',
          interests: user.interests || '',
        })
        setProfilePic(user.profilePic || '')
      }
    }
  }

  const loadVisitedPlaces = () => {
    const stored = localStorage.getItem('visitedPlaces')
    if (stored) {
      setVisitedPlaces(JSON.parse(stored))
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      setProfilePic(event.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          profilePic,
        }),
      })

      if (response.ok) {
        const updatedUser = await response.json()
        updateUser(updatedUser)
        alert('Profile saved successfully!')
      } else {
        alert('Failed to save profile')
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('Network error. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleAddPlace = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const placeData = {
      id: Date.now().toString(),
      name: formData.get('placeName'),
      group: formData.get('groupName'),
      image: formData.get('placeImage') || 'https://via.placeholder.com/64x64?text=Place',
    }

    const updatedPlaces = [...visitedPlaces, placeData]
    setVisitedPlaces(updatedPlaces)
    localStorage.setItem('visitedPlaces', JSON.stringify(updatedPlaces))
    setShowAddPlaceModal(false)
    e.target.reset()
  }

  const handleDeletePlace = (id) => {
    if (!confirm('Are you sure you want to delete this place?')) return
    const updatedPlaces = visitedPlaces.filter((place) => place.id !== id)
    setVisitedPlaces(updatedPlaces)
    localStorage.setItem('visitedPlaces', JSON.stringify(updatedPlaces))
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <header className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-10">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-800 dark:text-white p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
          </svg>
        </button>
        <h1 className="text-gray-800 dark:text-white text-lg font-bold">Edit Profile</h1>
        <button
          onClick={handleSave}
          disabled={saving}
          className="p-2 rounded-lg text-primary font-bold text-base hover:bg-primary/10 transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </header>

      <main className="p-4 flex-grow">
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="relative">
            <div
              className="w-32 h-32 rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700"
              style={profilePic ? { backgroundImage: `url(${profilePic})` } : {}}
            ></div>
            <button
              onClick={() => document.getElementById('profile-pic-input').click()}
              className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 hover:bg-primary/90 transition-colors"
            >
              <svg fill="currentColor" height="20" viewBox="0 0 256 256" width="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M208,56H180.28l-8.6-26.39A16,16,0,0,0,156.4,20H99.6a16,16,0,0,0-15.28,9.61L75.72,56H48a24,24,0,0,0-24,24V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Z"></path>
              </svg>
            </button>
            <input
              type="file"
              id="profile-pic-input"
              accept="image/*"
              className="hidden"
              onChange={handleProfilePicChange}
            />
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 px-1 mb-2">
                Name
              </label>
              <input
                className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary focus:border-primary text-gray-800 dark:text-white"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 px-1 mb-2">
                Email
              </label>
              <input
                className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400"
                id="email"
                name="email"
                value={formData.email}
                readOnly
                type="email"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 px-1 mb-2">
                Bio
              </label>
              <textarea
                className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary focus:border-primary text-gray-800 dark:text-white resize-none"
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="3"
                placeholder="Tell us about yourself..."
              ></textarea>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 px-1 mb-2">
                Location
              </label>
              <input
                className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary focus:border-primary text-gray-800 dark:text-white"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                type="text"
                placeholder="City, Country"
              />
            </div>

            <div>
              <label htmlFor="interests" className="block text-sm font-medium text-gray-700 dark:text-gray-300 px-1 mb-2">
                Travel Interests
              </label>
              <input
                className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary focus:border-primary text-gray-800 dark:text-white"
                id="interests"
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                type="text"
                placeholder="e.g., Adventure, Culture, Food, Photography"
              />
            </div>
          </form>
        </div>

        <div className="mt-8 max-w-md mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-800 dark:text-white text-xl font-bold">Visited Places</h3>
            <button
              onClick={() => setShowAddPlaceModal(true)}
              className="text-primary font-bold p-2 -mr-2 hover:bg-primary/10 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
              </svg>
            </button>
          </div>
          <div className="space-y-2">
            {visitedPlaces.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>No visited places yet.</p>
                <p className="text-sm">Add your first place above!</p>
              </div>
            ) : (
              visitedPlaces.map((place) => (
                <div
                  key={place.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600"
                >
                  <div
                    className="w-16 h-16 rounded-lg bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url(${place.image})` }}
                  ></div>
                  <div className="flex-1">
                    <p className="text-gray-800 dark:text-white font-medium">{place.name}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Group: {place.group}</p>
                  </div>
                  <button
                    onClick={() => handleDeletePlace(place.id)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                      <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16Z"></path>
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <button
        onClick={toggleTheme}
        className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-12 h-12 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
      </button>

      {showAddPlaceModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Add Visited Place</h3>
            <form onSubmit={handleAddPlace} className="space-y-4">
              <div>
                <label htmlFor="place-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Place Name
                </label>
                <input
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-800 dark:text-white"
                  id="place-name"
                  name="placeName"
                  type="text"
                  placeholder="e.g., Paris, France"
                  required
                />
              </div>
              <div>
                <label htmlFor="group-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Group Name
                </label>
                <input
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-800 dark:text-white"
                  id="group-name"
                  name="groupName"
                  type="text"
                  placeholder="e.g., Wanderlust Explorers"
                  required
                />
              </div>
              <div>
                <label htmlFor="place-image" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Image URL (optional)
                </label>
                <input
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-800 dark:text-white"
                  id="place-image"
                  name="placeImage"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddPlaceModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Add Place
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

