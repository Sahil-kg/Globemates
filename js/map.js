// GlobeMates Map Page - Enhanced with group markers and modal
(function() {
    // Wait for main.js to initialize authentication first
    function waitForAuth() {
        return new Promise((resolve) => {
            const checkAuth = () => {
                const token = localStorage.getItem('token');
                const user = localStorage.getItem('user');
                
                if (!token || !user) {
                    alert('Please log in to access the map');
                    window.location.href = 'login.html';
                    return;
                }
                resolve(true);
            };
            
            // Check immediately, or wait a bit for main.js to load
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', checkAuth);
            } else {
                setTimeout(checkAuth, 100); // Give main.js time to initialize
            }
        });
    }
    
    // Initialize map after auth is confirmed
    waitForAuth().then(() => {
        initializeMap();
    }).catch((error) => {
        console.error('Auth failed:', error);
    });
    
    function initializeMap() {
    // Query param helpers
    function getQueryParam(name) {
        const params = new URLSearchParams(window.location.search);
        return params.get(name) || '';
    }
    function setQueryParam(name, value) {
        const params = new URLSearchParams(window.location.search);
        if (value) params.set(name, value); else params.delete(name);
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.replaceState({}, '', newUrl);
    }

    // Sample data for groups at various locations
    const groupLocations = [
        { lat: 37.7749, lng: -122.4194, city: 'San Francisco, CA', groups: [
            { name: 'Adventure Seekers', probability: 80, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E' },
            { name: 'Golden Gate Getaway', probability: 90, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT_kUArQ0HFAhzNGehsoH83izIOtKPHwF3cz1C2Syd1sR3zPwrWsxKmuq4S0hI0i4Uep6kZbdMbGMdfG_vgDly7s7thsx2_eKjAkop2zFArxPUMjePW3pvBhQDKEbFjG3jyt9IX70ngSZJeVYjS1CtgX-n19VR4X5WfK76mly7Df3DAf_pJ-lUJw1o9Kp0jOuHQilbtNdZP7UIOncNsKVZB6pJ6aVP3uIJlI26PRhXpdEkaYnpk-H9oA1BXa578CLixxSPTEpy8Yw' },
            { name: 'Bay Area Wanderers', probability: 75, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTRX2cakT5Qfaa3UVxLX7j9neS47oGn3EqIcPuI1m1excJ34smqHKAYeWWJ9tj9kVP0v04Yj0B3q76OKy8XlZgrsV6DXwJaEAHu-XGmH6jU9eIKtADK8kr1ZhYyQzQvuESUmUdr5RBte2hagjwY5jVlWTmonFTuk8Ph0BRRnUluQa2qvGKn6y29upR2wehK71o7c12KFQLUmQWJjbBPEU9yr49d7Dwf8THF_Ei59LYc3sLCtZJweSyV492Z_rSt0QxN-eHAFyHGM' }
        ]},
        { lat: 40.7128, lng: -74.0060, city: 'New York, NY', groups: [
            { name: 'City Explorers', probability: 65, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTRX2cakT5Qfaa3UVxLX7j9neS47oGn3EqIcPuI1m1excJ34smqHKAYeWWJ9tj9kVP0v04Yj0B3q76OKy8XlZgrsV6DXwJaEAHu-XGmH6jU9eIKtADK8kr1ZhYyQzQvuESUmUdr5RBte2hagjwY5jVlWTmonFTuk8Ph0BRRnUluQa2qvGKn6y29upR2wehK71o7c12KFQLUmQWJjbBPEU9yr49d7Dwf8THF_Ei59LYc3sLCtZJweSyV492Z_rSt0QxN-eHAFyHGM' },
            { name: 'Manhattan Travelers', probability: 85, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E' }
        ]},
        { lat: 34.0522, lng: -118.2437, city: 'Los Angeles, CA', groups: [
            { name: 'Hollywood Hikers', probability: 70, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT_kUArQ0HFAhzNGehsoH83izIOtKPHwF3cz1C2Syd1sR3zPwrWsxKmuq4S0hI0i4Uep6kZbdMbGMdfG_vgDly7s7thsx2_eKjAkop2zFArxPUMjePW3pvBhQDKEbFjG3jyt9IX70ngSZJeVYjS1CtgX-n19VR4X5WfK76mly7Df3DAf_pJ-lUJw1o9Kp0jOuHQilbtNdZP7UIOncNsKVZB6pJ6aVP3uIJlI26PRhXpdEkaYnpk-H9oA1BXa578CLixxSPTEpy8Yw' }
        ]},
        { lat: 51.5074, lng: -0.1278, city: 'London, UK', groups: [
            { name: 'London Wanderers', probability: 88, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E' },
            { name: 'British Backpackers', probability: 92, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTRX2cakT5Qfaa3UVxLX7j9neS47oGn3EqIcPuI1m1excJ34smqHKAYeWWJ9tj9kVP0v04Yj0B3q76OKy8XlZgrsV6DXwJaEAHu-XGmH6jU9eIKtADK8kr1ZhYyQzQvuESUmUdr5RBte2hagjwY5jVlWTmonFTuk8Ph0BRRnUluQa2qvGKn6y29upR2wehK71o7c12KFQLUmQWJjbBPEU9yr49d7Dwf8THF_Ei59LYc3sLCtZJweSyV492Z_rSt0QxN-eHAFyHGM' },
            { name: 'Thames Travelers', probability: 78, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT_kUArQ0HFAhzNGehsoH83izIOtKPHwF3cz1C2Syd1sR3zPwrWsxKmuq4S0hI0i4Uep6kZbdMbGMdfG_vgDly7s7thsx2_eKjAkop2zFArxPUMjePW3pvBhQDKEbFjG3jyt9IX70ngSZJeVYjS1CtgX-n19VR4X5WfK76mly7Df3DAf_pJ-lUJw1o9Kp0jOuHQilbtNdZP7UIOncNsKVZB6pJ6aVP3uIJlI26PRhXpdEkaYnpk-H9oA1BXa578CLixxSPTEpy8Yw' }
        ]},
        { lat: 48.8566, lng: 2.3522, city: 'Paris, France', groups: [
            { name: 'Parisian Explorers', probability: 82, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTRX2cakT5Qfaa3UVxLX7j9neS47oGn3EqIcPuI1m1excJ34smqHKAYeWWJ9tj9kVP0v04Yj0B3q76OKy8XlZgrsV6DXwJaEAHu-XGmH6jU9eIKtADK8kr1ZhYyQzQvuESUmUdr5RBte2hagjwY5jVlWTmonFTuk8Ph0BRRnUluQa2qvGKn6y29upR2wehK71o7c12KFQLUmQWJjbBPEU9yr49d7Dwf8THF_Ei59LYc3sLCtZJweSyV492Z_rSt0QxN-eHAFyHGM' },
            { name: 'Eiffel Enthusiasts', probability: 95, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E' }
        ]}
    ];

    // Initialize map
    const map = L.map('map', { zoomControl: false }).setView([20, 0], 2);

    // Tile layer with theme support
    function makeTileLayer() {
        const isDark = document.documentElement.classList.contains('dark');
        const url = isDark
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
        return L.tileLayer(url, { maxZoom: 18, attribution: '© OpenStreetMap contributors' });
    }
    let tileLayer = makeTileLayer().addTo(map);

    // Custom marker icon showing group count
    function createCustomIcon(groupCount) {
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
                    ${groupCount}
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
    }

    // Popup content
    function createPopupContent(location) {
        const isDark = document.documentElement.classList.contains('dark');
        const textColor = isDark ? '#ffffff' : '#000000';
        const secondaryText = isDark ? '#9ca3af' : '#6b7280';
        const borderColor = isDark ? '#374151' : '#e5e7eb';

        let content = `
            <div style="min-width: 320px; font-family: system-ui, -apple-system, sans-serif; color: ${textColor};">
                <div style="margin-bottom: 12px;">
                    <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 4px 0;">${location.city}</h3>
                    <p style="font-size: 14px; color: ${secondaryText}; margin: 0;">${location.groups.length} group${location.groups.length > 1 ? 's' : ''} planning trips here</p>
                </div>
                <button 
                    onclick="openCreateGroupModal('${location.city}', ${location.lat}, ${location.lng})" 
                    style="
                        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                        color: white;
                        border: none;
                        padding: 10px 16px;
                        border-radius: 8px;
                        font-size: 14px;
                        font-weight: bold;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        width: 100%;
                        justify-content: center;
                        margin-bottom: 12px;
                        transition: opacity 0.2s;
                    "
                    onmouseover="this.style.opacity='0.9'"
                    onmouseout="this.style.opacity='1'"
                >
                    <span class="material-symbols-outlined" style="font-size: 18px;">add_circle</span>
                    <span>Create New Group</span>
                </button>
                <div style="max-height: 300px; overflow-y: auto;">
        `;

        location.groups.forEach((group, index) => {
            content += `
                <div style="margin-bottom: ${index < location.groups.length - 1 ? '12px' : '0'}; padding-bottom: ${index < location.groups.length - 1 ? '12px' : '0'}; border-bottom: ${index < location.groups.length - 1 ? `1px solid ${borderColor}` : 'none'};">
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                        <img src="${group.avatar}" alt="${group.name}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;">
                        <div style="flex: 1;">
                            <p style="font-weight: bold; margin: 0 0 4px 0; font-size: 15px;">${group.name}</p>
                            <p style="font-size: 13px; color: ${secondaryText}; margin: 0;">Trip probability: ${group.probability}%</p>
                        </div>
                    </div>
                    <button 
                        onclick="openChat('${group.name}')" 
                        style="
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            border: none;
                            padding: 8px 16px;
                            border-radius: 8px;
                            font-size: 14px;
                            font-weight: bold;
                            cursor: pointer;
                            display: flex;
                            align-items: center;
                            gap: 6px;
                            width: 100%;
                            justify-content: center;
                            transition: opacity 0.2s;
                        "
                        onmouseover="this.style.opacity='0.9'"
                        onmouseout="this.style.opacity='1'"
                    >
                        <span class="material-symbols-outlined" style="font-size: 18px;">forum</span>
                        <span>Chat with ${group.name}</span>
                    </button>
                </div>
            `;
        });

        content += `
                </div>
            </div>
        `;
        return content;
    }

    // Add markers for each location
    const markers = [];
    groupLocations.forEach((location) => {
        const m = L.marker([location.lat, location.lng], { icon: createCustomIcon(location.groups.length) }).addTo(map);
        m.bindPopup(createPopupContent(location), { maxWidth: 400, className: 'custom-popup' });
        markers.push(m);
    });

    // Chat function
    window.openChat = function(groupName) {
        alert(`Opening chat with ${groupName}...`);
    };

    // Create group modal handlers
    window.openCreateGroupModal = function(city, lat, lng) {
        const modal = document.getElementById('create-group-modal');
        const locationInput = document.getElementById('group-location');
        if (!modal || !locationInput) return;
        locationInput.value = city;
        locationInput.dataset.lat = String(lat);
        locationInput.dataset.lng = String(lng);
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };
    window.closeCreateGroupModal = function() {
        const modal = document.getElementById('create-group-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        const form = document.getElementById('create-group-form');
        if (form) form.reset();
    };
    window.handleCreateGroup = function(e) {
        e.preventDefault();
        const groupName = document.getElementById('group-name').value;
        const groupDescription = document.getElementById('group-description').value; // currently unused
        const tripProbability = document.getElementById('trip-probability').value;
        const locationInput = document.getElementById('group-location');
        const city = locationInput.value;
        const lat = parseFloat(locationInput.dataset.lat);
        const lng = parseFloat(locationInput.dataset.lng);

        const newGroup = { name: groupName, probability: parseInt(tripProbability, 10), avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0QgWIfgPjr2zEuNsDv9m9Os4vtDFvmOoMJgpaehZeRiJl1zsVhIFYZK8EYOyc3IIt3lzzz5ropfmmniWBqdMtvtLbf_Fpq_B6ul4sQVRSA0xf3sqGGednwIF9Nv2zQrTjwBOAIkgm1OKs4JP1FqL-bKoPb5d_QdMvV20qCtT2cHGnNvOmlO3AmyytJxjUUys1ADcb4Tsaz6W0O8o0sPqm8hOAHG_SKUq4AFH0jObKac-UFQdRjai2ZrPdJSY2AEv7S2Ctl8-x4E' };

        let location = groupLocations.find((loc) => loc.city === city);
        if (location) {
            location.groups.push(newGroup);
            // update marker at coords
            const markerAt = markers.find((mk) => mk.getLatLng().lat === lat && mk.getLatLng().lng === lng);
            if (markerAt) {
                map.removeLayer(markerAt);
                const nm = L.marker([lat, lng], { icon: createCustomIcon(location.groups.length) }).addTo(map);
                nm.bindPopup(createPopupContent(location), { maxWidth: 400, className: 'custom-popup' });
                const idx = markers.indexOf(markerAt);
                markers[idx] = nm;
            }
        } else {
            const newLocation = { lat, lng, city, groups: [newGroup] };
            groupLocations.push(newLocation);
            const nm = L.marker([lat, lng], { icon: createCustomIcon(1) }).addTo(map);
            nm.bindPopup(createPopupContent(newLocation), { maxWidth: 400, className: 'custom-popup' });
            markers.push(nm);
        }

        alert(`Group "${groupName}" created successfully!`);
        window.closeCreateGroupModal();
    };

    // Click map to open create group modal at clicked location (reverse geocode city)
    map.on('click', function(e) {
        const { lat, lng } = e.latlng;
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
            .then((r) => r.json())
            .then((data) => {
                const city = (data.address && (data.address.city || data.address.town || data.address.village)) || (data.display_name ? data.display_name.split(',')[0] : 'Custom Location');
                window.openCreateGroupModal(city, lat, lng);
            })
            .catch(() => window.openCreateGroupModal('Custom Location', lat, lng));
    });

    // Custom zoom and locate controls
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const locateBtn = document.getElementById('locate-btn');
    if (zoomInBtn) zoomInBtn.addEventListener('click', (e) => { e.preventDefault(); map.zoomIn(); });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', (e) => { e.preventDefault(); map.zoomOut(); });
    if (locateBtn && navigator.geolocation) {
        locateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const lat = pos.coords.latitude; const lon = pos.coords.longitude;
                    map.setView([lat, lon], 13);
                    L.marker([lat, lon]).addTo(map).bindPopup('You are here!').openPopup();
                },
                () => alert('Unable to get your location. Please enable location services.')
            );
        });
    }

    // Map search
    const form = document.getElementById('map-search-form');
    const input = document.getElementById('map-destination');
    let searchMarker;
    
    if (form && input) {
        // Ensure search button stays visible
        const searchButton = form.querySelector('button[type="submit"]');
        if (searchButton) {
            searchButton.style.display = 'inline-block';
            searchButton.style.visibility = 'visible';
            searchButton.style.opacity = '1';
        }
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const destination = input.value.trim();
            if (!destination) return;
            setQueryParam('q', destination);
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}`);
                const data = await res.json();
                if (data && data.length > 0) {
                    const { lat, lon, display_name } = data[0];
                    map.setView([lat, lon], 12);
                    if (searchMarker) searchMarker.setLatLng([lat, lon]);
                    else searchMarker = L.marker([lat, lon]).addTo(map);
                    searchMarker.bindPopup(display_name).openPopup();
                } else {
                    alert('Location not found. Please try a different search.');
                }
            } catch (err) {
                console.error('Search error:', err);
                alert('Error searching for location.');
            }
        });
    }

    // Theme toggle tiles update
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            setTimeout(() => {
                if (tileLayer) map.removeLayer(tileLayer);
                tileLayer = makeTileLayer().addTo(map);
                // update popup chrome colors via injected style
                updatePopupStyle();
            }, 100);
        });
    }

    function updatePopupStyle() {
        const style = document.getElementById('leaflet-popup-theme-style') || document.createElement('style');
        style.id = 'leaflet-popup-theme-style';
        style.textContent = `
            .leaflet-popup-content-wrapper { background-color: ${document.documentElement.classList.contains('dark') ? '#1f2937' : '#ffffff'}; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
            .leaflet-popup-tip { background-color: ${document.documentElement.classList.contains('dark') ? '#1f2937' : '#ffffff'}; }
            .leaflet-popup-content { margin: 16px; }
        `;
        if (!style.parentNode) document.head.appendChild(style);
    }
    updatePopupStyle();

    // Load query from URL on first load
    const initialQuery = getQueryParam('q');
    if (initialQuery && input) {
        input.value = initialQuery;
        // trigger search
        form && form.dispatchEvent(new Event('submit'));
    }
    
    } // End of initializeMap function
})();

