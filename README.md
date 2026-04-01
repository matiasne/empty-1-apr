# Test

A modern, production-ready HTML/JavaScript boilerplate project built with best practices and modern tooling.

## Features

- ✨ Modern ES6+ JavaScript with modules
- 📱 Responsive design with mobile-first approach
- ⚡ Fast development with Vite
- 🔧 Code linting with ESLint
- 💅 Code formatting with Prettier
- 📦 Optimized production builds
- 🎨 Clean, semantic HTML structure
- 🚀 Performance optimized
- ♿ Accessibility focused

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Build Tool**: Vite
- **Code Quality**: ESLint, Prettier
- **Styling**: Vanilla CSS with modern features

## Project Structure

```
test/
├── src/
│   ├── css/
│   │   └── main.css          # Main stylesheet
│   ├── js/
│   │   ├── modules/
│   │   │   ├── ui.js         # UI controller
│   │   │   ├── forms.js      # Form handling
│   │   │   ├── navigation.js # Navigation logic
│   │   │   └── utils.js      # Utility functions
│   │   └── main.js           # Main application entry point
│   └── index.html            # Main HTML file
├── public/
│   └── favicon.ico           # Favicon
├── dist/                     # Production build (generated)
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── eslint.config.js          # ESLint configuration
├── .prettierrc               # Prettier configuration
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js (version 18.0.0 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository** (if this is a git repo) or navigate to the project directory:
   ```bash
   cd test
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Development

1. **Start the development server**:
   ```bash
   npm run dev
   ```
   This will start Vite's development server, typically at `http://localhost:3000`

2. **Open your browser** and navigate to the provided URL

3. **Start coding!** The development server will automatically reload when you make changes

### Building for Production

1. **Create a production build**:
   ```bash
   npm run build
   ```
   This creates an optimized build in the `dist/` folder

2. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

### Code Quality

- **Lint your code**:
  ```bash
  npm run lint
  ```

- **Auto-fix linting issues**:
  ```bash
  npm run lint:fix
  ```

- **Format your code**:
  ```bash
  npm run format
  ```

- **Check code formatting**:
  ```bash
  npm run format:check
  ```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check if code is formatted |

## Features in Detail

### 📱 Responsive Design
- Mobile-first CSS approach
- Flexible grid system
- Responsive navigation with mobile menu
- Optimized for all screen sizes

### ⚡ Modern JavaScript
- ES6+ modules and features
- Clean, modular architecture
- Utility functions for common tasks
- Form validation and handling
- Smooth scrolling navigation

### 🎨 CSS Architecture
- Modern CSS features (Grid, Flexbox, Custom Properties)
- Component-based styling
- Consistent design system
- Smooth animations and transitions

### 🔧 Developer Experience
- Hot module replacement with Vite
- Automatic code formatting
- Comprehensive linting rules
- Source maps for debugging

## Browser Support

This project supports all modern browsers:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow the existing code style
- Run `npm run lint` and `npm run format` before committing
- Write meaningful commit messages
- Add comments for complex logic

## Customization

### Styling
- Modify `src/css/main.css` for global styles
- Update CSS custom properties for quick theme changes
- Add new stylesheets as needed

### JavaScript
- Add new modules in `src/js/modules/`
- Import and use modules in `src/js/main.js`
- Follow the existing modular architecture

### Configuration
- Update `vite.config.js` for build settings
- Modify `eslint.config.js` for linting rules
- Adjust `.prettierrc` for code formatting preferences

## Performance

- Optimized CSS and JavaScript bundles
- Image optimization (when images are added)
- Code splitting for better loading
- Minimal runtime overhead

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the repository or contact the development team.

---

Built with ❤️ using modern web technologies.