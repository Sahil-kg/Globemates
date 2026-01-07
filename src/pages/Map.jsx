import { useEffect, useState, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function MapThemeUpdater({ isDark }) {
  const map = useMap()
  
  useEffect(() => {
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer)
      }
    })
    
    const tileLayer = L.tileLayer(
      isDark
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }
    )
    
    tileLayer.addTo(map)
  }, [isDark, map])
  
  return null
}

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e)
    },
  })
  return null
}

function createCustomIcon(count) {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 16px;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        cursor: pointer;
      ">
        ${count}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  })
}

export default function Map() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { isDark, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [mapCenter, setMapCenter] = useState([20, 0])
  const [mapZoom, setMapZoom] = useState(2)
  const [searchedLocation, setSearchedLocation] = useState(null)
  const [groupLocations, setGroupLocations] = useState([])
  const [isMapClickEnabled, setIsMapClickEnabled] = useState(true)

  // Load groups from localStorage on mount
  useEffect(() => {
    const savedGroups = localStorage.getItem('mapGroups')
    if (savedGroups) {
      try {
        const groups = JSON.parse(savedGroups)
        setGroupLocations(groups)
      } catch (e) {
        console.error('Error loading saved groups:', e)
      }
    } else {
      // Default sample groups with WhatsApp links
      const defaultGroups = [
        {
          lat: 37.7749,
          lng: -122.4194,
          city: 'San Francisco, CA',
          groups: [
            { 
              id: Date.now(), 
              name: 'Adventure Seekers', 
              probability: 80, 
              avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E',
              whatsappLink: `https://wa.me/?text=${encodeURIComponent('Hi! I\'m interested in joining the "Adventure Seekers" travel group for San Francisco, CA.')}`
            },
            { 
              id: Date.now() + 1, 
              name: 'Golden Gate Getaway', 
              probability: 90, 
              avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT_kUArQ0HFAhzNGehsoH83izIOtKPHwF3cz1C2Syd1sR3zPwrWsxKmuq4S0hI0i4Uep6kZbdMbGMdfG_vgDly7s7thsx2_eKjAkop2zFArxPUMjePW3pvBhQDKEbFjG3jyt9IX70ngSZJeVYjS1CtgX-n19VR4X5WfK76mly7Df3DAf_pJ-lUJw1o9Kp0jOuHQilbtNdZP7UIOncNsKVZB6pJ6aVP3uIJlI26PRhXpdEkaYnpk-H9oA1BXa578CLixxSPTEpy8Yw',
              whatsappLink: `https://wa.me/?text=${encodeURIComponent('Hi! I\'m interested in joining the "Golden Gate Getaway" travel group for San Francisco, CA.')}`
            },
          ],
        },
        {
          lat: 40.7128,
          lng: -74.0060,
          city: 'New York, NY',
          groups: [
            { 
              id: Date.now() + 2, 
              name: 'City Explorers', 
              probability: 65, 
              avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTRX2cakT5Qfaa3UVxLX7j9neS47oGn3EqIcPuI1m1excJ34smqHKAYeWWJ9tj9kVP0v04Yj0B3q76OKy8XlZgrsV6DXwJaEAHu-XGmH6jU9eIKtADK8kr1ZhYyQzQvuESUmUdr5RBte2hagjwY5jVlWTmonFTuk8Ph0BRRnUluQa2qvGKn6y29upR2wehK71o7c12KFQLUmQWJjbBPEU9yr49d7Dwf8THF_Ei59LYc3sLCtZJweSyV492Z_rSt0QxN-eHAFyHGM',
              whatsappLink: `https://wa.me/?text=${encodeURIComponent('Hi! I\'m interested in joining the "City Explorers" travel group for New York, NY.')}`
            },
          ],
        },
      ]
      setGroupLocations(defaultGroups)
      localStorage.setItem('mapGroups', JSON.stringify(defaultGroups))
    }
  }, [])

  useEffect(() => {
    const query = searchParams.get('q')
    if (query && query !== searchQuery) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [searchParams])

  const performSearch = async (query) => {
    if (!query) return
    
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`)
      const data = await response.json()
      
      if (data && data.length > 0) {
        const { lat, lon, display_name } = data[0]
        const location = {
          lat: parseFloat(lat),
          lng: parseFloat(lon),
          city: display_name,
          displayName: display_name
        }
        setSearchedLocation(location)
        setMapCenter([location.lat, location.lng])
        setMapZoom(12)
        
        // Update URL without triggering navigation
        setSearchParams({ q: query })
      }
    } catch (error) {
      console.error('Search error:', error)
      alert('Error searching for location. Please try again.')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (searchQuery.trim()) {
      performSearch(searchQuery.trim())
    }
  }

  const handleMapClick = async (e) => {
    if (!isMapClickEnabled) return
    
    const { lat, lng } = e.latlng
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
      const data = await response.json()
      const city = (data.address && (data.address.city || data.address.town || data.address.village)) || 
                   (data.display_name ? data.display_name.split(',')[0] : 'Custom Location')
      setSelectedLocation({ lat, lng, city, displayName: data.display_name || city })
      setShowCreateModal(true)
    } catch (error) {
      setSelectedLocation({ lat, lng, city: 'Custom Location', displayName: 'Custom Location' })
      setShowCreateModal(true)
    }
  }

  const generateWhatsAppLink = (groupName, location, customLink = '') => {
    // If a custom WhatsApp group link is provided, use it
    if (customLink && customLink.trim()) {
      return customLink.trim()
    }
    
    // Otherwise, create a WhatsApp message link that opens with a pre-filled message
    const message = encodeURIComponent(
      `Hi! I'm interested in joining the "${groupName}" travel group for ${location.city || location.displayName || 'this location'}.`
    )
    // This opens WhatsApp with a pre-filled message
    // Users can then share this with group admins or create a group
    return `https://wa.me/?text=${message}`
  }

  const handleCreateGroup = (location, groupData) => {
    const whatsappLink = generateWhatsAppLink(groupData.name, location, groupData.whatsappLink)
    const newGroup = {
      id: Date.now(),
      name: groupData.name,
      probability: groupData.probability || 50,
      avatar: groupData.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E',
      description: groupData.description || '',
      whatsappLink: whatsappLink,
      createdAt: new Date().toISOString()
    }

    // Find if location already exists
    const existingLocationIndex = groupLocations.findIndex(
      loc => Math.abs(loc.lat - location.lat) < 0.01 && Math.abs(loc.lng - location.lng) < 0.01
    )

    let updatedLocations
    if (existingLocationIndex >= 0) {
      // Add group to existing location
      updatedLocations = [...groupLocations]
      updatedLocations[existingLocationIndex].groups.push(newGroup)
    } else {
      // Create new location with group
      updatedLocations = [
        ...groupLocations,
        {
          lat: location.lat,
          lng: location.lng,
          city: location.city,
          groups: [newGroup]
        }
      ]
    }

    setGroupLocations(updatedLocations)
    localStorage.setItem('mapGroups', JSON.stringify(updatedLocations))
    setShowCreateModal(false)
    setSelectedLocation(null)
    
    // Redirect to WhatsApp after creating group
    if (whatsappLink) {
      window.open(whatsappLink, '_blank')
    }
  }

  const handleJoinGroup = (group) => {
    if (group.whatsappLink) {
      window.open(group.whatsappLink, '_blank')
    } else {
      // Fallback: Generate WhatsApp link
      const message = encodeURIComponent(
        `Hi! I'm interested in joining the "${group.name}" travel group.`
      )
      window.open(`https://wa.me/?text=${message}`, '_blank')
    }
  }

  const handleCreateGroupForSearch = () => {
    if (searchedLocation) {
      setSelectedLocation({
        lat: searchedLocation.lat,
        lng: searchedLocation.lng,
        city: searchedLocation.city || searchedLocation.displayName,
        displayName: searchedLocation.displayName
      })
      setShowCreateModal(true)
    }
  }

  const tileUrl = useMemo(() => 
    isDark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    [isDark]
  )

  return (
    <div className="h-screen flex flex-col">
      <header className="flex items-center justify-between h-16 px-4 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 z-10">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-gray-800 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back
        </button>
        <div className="flex items-center gap-2">
          <form onSubmit={handleSubmit} className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => {
                e.stopPropagation()
                setIsMapClickEnabled(false)
                setTimeout(() => setIsMapClickEnabled(true), 100)
              }}
              className="w-72 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Search for a place..."
              type="text"
            />
            <button
              type="submit"
              onClick={(e) => e.stopPropagation()}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-primary/90 transition-colors"
            >
              Search
            </button>
          </form>
          {searchedLocation && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleCreateGroupForSearch()
              }}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-green-700 transition-colors flex items-center gap-2"
              title="Create group for searched location"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Create Group</span>
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
          >
            <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
          </button>
          {user && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/profile')}
                className="relative w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-2 border-primary shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer overflow-hidden group"
              >
                {user.profilePic ? (
                  <div
                    className="w-full h-full bg-cover bg-center rounded-full"
                    style={{ backgroundImage: `url(${user.profilePic})` }}
                  ></div>
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center bg-primary text-white font-bold text-sm">
                    {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'U'}
                  </span>
                )}
              </button>
              <button
                onClick={logout}
                className="rounded-lg px-4 py-2 text-sm font-bold text-gray-800 dark:text-gray-200 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>
      
      <div className="flex-1 relative" style={{ height: 'calc(100vh - 64px)' }}>
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: '100%', width: '100%' }}
          key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
        >
          <TileLayer
            url={tileUrl}
            attribution='© OpenStreetMap contributors'
          />
          <MapThemeUpdater isDark={isDark} />
          {isMapClickEnabled && <MapClickHandler onMapClick={handleMapClick} />}
          {/* Show searched location marker if exists */}
          {searchedLocation && (() => {
            // Find existing groups at searched location
            const existingLocation = groupLocations.find(
              loc => Math.abs(loc.lat - searchedLocation.lat) < 0.01 && 
                     Math.abs(loc.lng - searchedLocation.lng) < 0.01
            )
            const groupsAtLocation = existingLocation ? existingLocation.groups : []
            
            return (
              <Marker
                position={[searchedLocation.lat, searchedLocation.lng]}
                icon={L.divIcon({
                  className: 'searched-location-marker',
                  html: `
                    <div style="
                      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                      color: white;
                      width: 50px;
                      height: 50px;
                      border-radius: 50%;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      font-weight: bold;
                      font-size: 20px;
                      border: 3px solid white;
                      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                      cursor: pointer;
                    ">
                      📍
                    </div>
                  `,
                  iconSize: [50, 50],
                  iconAnchor: [25, 25],
                })}
              >
                <Popup>
                  <div className="min-w-[320px]">
                    <h3 className="text-lg font-bold mb-2">{searchedLocation.displayName || searchedLocation.city}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {groupsAtLocation.length > 0 
                        ? `${groupsAtLocation.length} group${groupsAtLocation.length > 1 ? 's' : ''} planning trips here`
                        : 'Searched location'}
                    </p>
                    {groupsAtLocation.length > 0 && (
                      <div className="mb-4 space-y-2 max-h-40 overflow-y-auto">
                        {groupsAtLocation.map((group, idx) => (
                          <div key={group.id || idx} className="pb-2 border-b border-gray-200 dark:border-gray-700 last:border-0">
                            <div className="flex items-center gap-2 mb-1">
                              <img src={group.avatar} alt={group.name} className="w-8 h-8 rounded-full object-cover" />
                              <div className="flex-1">
                                <p className="font-bold text-sm">{group.name}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-400">Trip probability: {group.probability}%</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => handleJoinGroup(group)}
                              className="w-full px-3 py-1 bg-primary text-white rounded text-xs font-bold hover:bg-primary/90 transition-colors"
                            >
                              Join on WhatsApp
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      onClick={handleCreateGroupForSearch}
                      className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-bold flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      Create Group & Open WhatsApp
                    </button>
                  </div>
                </Popup>
              </Marker>
            )
          })()}
          {groupLocations
            .filter(location => 
              !searchedLocation || 
              Math.abs(location.lat - searchedLocation.lat) >= 0.01 || 
              Math.abs(location.lng - searchedLocation.lng) >= 0.01
            )
            .map((location, idx) => (
            <Marker
              key={idx}
              position={[location.lat, location.lng]}
              icon={createCustomIcon(location.groups.length)}
            >
              <Popup>
                <div className="min-w-[320px]">
                  <h3 className="text-lg font-bold mb-2">{location.city}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {location.groups.length} group{location.groups.length > 1 ? 's' : ''} planning trips here
                  </p>
                  {location.groups.map((group, gIdx) => (
                    <div key={gIdx} className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                      <div className="flex items-center gap-3 mb-2">
                        <img src={group.avatar} alt={group.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                          <p className="font-bold">{group.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Trip probability: {group.probability}%</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleJoinGroup(group)}
                        className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-bold"
                      >
                        Join on WhatsApp
                      </button>
                    </div>
                  ))}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {showCreateModal && selectedLocation && (
        <CreateGroupModal
          location={selectedLocation}
          onClose={() => {
            setShowCreateModal(false)
            setSelectedLocation(null)
          }}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  )
}

function CreateGroupModal({ location, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    probability: 50,
    whatsappLink: '', // Optional: Manual WhatsApp group link
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onCreate(location, formData)
      setFormData({ name: '', description: '', probability: 50, whatsappLink: '' })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md p-6 relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Create New Group</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Location: {location.displayName || location.city}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Group Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Enter group name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Tell others about your group..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Trip Probability: {formData.probability}%
            </label>
            <input
              type="range"
              name="probability"
              value={formData.probability}
              onChange={handleChange}
              min="0"
              max="100"
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              WhatsApp Group Link (Optional)
            </label>
            <input
              type="url"
              name="whatsappLink"
              value={formData.whatsappLink}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-gray-900 dark:text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="https://chat.whatsapp.com/..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Leave empty to generate a WhatsApp message link automatically
            </p>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-gradient-to-r from-green-600 to-green-700 px-4 py-2 text-sm font-bold text-white shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Create & Open WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

