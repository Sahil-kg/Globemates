# GlobeMates Project Structure

This file documents the project structure and organization.

## Directory Structure

```
globemates/
├── index.html              # Main HTML file
├── styles/
│   └── main.css            # Custom CSS styles
├── js/
│   └── main.js             # JavaScript functionality
├── assets/
│   ├── images/             # Project images
│   │   ├── destinations/   # Destination photos
│   │   ├── users/          # User profile images
│   │   └── icons/          # Custom icons
│   ├── fonts/              # Custom fonts (if any)
│   └── data/               # JSON data files
├── docs/                   # Documentation
├── tests/                  # Test files
├── package.json            # Project dependencies
├── README.md              # Project documentation
└── .gitignore             # Git ignore rules
```

## File Descriptions

### Core Files
- `index.html`: Main landing page with hero section, features, destinations, and stories
- `styles/main.css`: Custom CSS with animations, responsive design, and dark mode support
- `js/main.js`: JavaScript for interactivity, search, dark mode toggle, and animations

### Assets
- `assets/images/destinations/`: High-quality destination photos
- `assets/images/users/`: User profile pictures for testimonials
- `assets/images/icons/`: Custom icons and logos
- `assets/data/`: JSON files for destinations, user data, etc.

### Documentation
- `docs/`: Additional documentation files
- `README.md`: Project overview and setup instructions

## Asset Guidelines

### Images
- Use WebP format for better compression
- Provide fallback formats (JPEG/PNG)
- Optimize images for web (compress without quality loss)
- Use descriptive alt text for accessibility

### Icons
- Use Material Symbols for consistency
- Create custom icons in SVG format
- Ensure icons are scalable and accessible

### Data
- Store static data in JSON format
- Use consistent naming conventions
- Validate JSON structure

## Development Notes

- All external resources are loaded via CDN
- Responsive design follows mobile-first approach
- Dark mode is implemented with CSS custom properties
- JavaScript is vanilla (no frameworks) for simplicity
- Accessibility features are built-in
