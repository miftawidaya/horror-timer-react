# 🎃 Horror Timer

A horror-themed countdown timer built with React, TypeScript, and Tailwind CSS. Features stunning visual effects including fog animations, particle effects, and a dark horror aesthetic.

**[🌐 Live Demo →](https://horror-timer.mifta.dev)**

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📸 Preview

![Horror Timer Demo](./docs/screenshots/demo.png)

> A dark, atmospheric countdown timer with fog effects and horror-themed animations

## 🎯 Use Cases

Perfect for:

- 🎮 Game developers adding atmospheric timers to horror games
- 🎬 Content creators for spooky challenges and Halloween streams
- 📚 Learning modern React patterns with TypeScript and Vite
- 🏋️ Fitness apps needing themed workout timers
- 🎃 Halloween-themed applications and events
- ⏱️ Any project requiring a customizable countdown timer

## ✨ Features

- ⏱️ **Countdown Timer** - Set custom minutes (1-99) and countdown with precision
- 🎨 **Horror Theme** - Dark aesthetic with red glowing effects and animations
- 🌫️ **Visual Effects** - Fog overlays, particle effects, and shaking animations
- ⌨️ **Keyboard Support** - Press Enter to start timer from input field
- ♿ **Accessible** - ARIA labels and keyboard navigation support
- 📱 **Responsive** - Works seamlessly on desktop and mobile devices
- 🎯 **Type Safe** - Full TypeScript support with strict mode
- 🛡️ **Error Handling** - Error boundaries for graceful error handling

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended: use [nvm](https://github.com/nvm-sh/nvm))
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone https://github.com/miftawidaya/horror-timer-react.git
cd horror-timer-react
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:8080](http://localhost:8080) in your browser

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Project Structure

```
horror-timer-react/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and media files
│   ├── components/        # React components
│   │   ├── HorrorTimer/  # Timer component modules
│   │   └── ui/           # Reusable UI components
│   ├── constants/         # Application constants
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── pages/            # Page components
│   ├── types/            # TypeScript type definitions
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── .env.example          # Environment variables example
├── eslint.config.js      # ESLint configuration
├── package.json          # Dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite configuration
```

## 🎯 Key Components

### `HorrorTimer`

Main timer component that orchestrates all timer functionality and visual effects.

### `useTimer` Hook

Custom hook that manages timer state and logic, including:

- Timer countdown
- Pause/resume functionality
- Reset functionality
- Time formatting

### `ErrorBoundary`

Error boundary component that catches React errors and displays a user-friendly error message.

## 🛠️ Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks

## 🌐 Browser Support

Tested and working on:

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

> **Note**: Requires a modern browser with ES2020 support

## 📝 Code Quality

Built with modern development practices:

- ✅ TypeScript strict mode enabled
- ✅ Component composition and separation of concerns
- ✅ Custom hooks for reusable logic
- ✅ Proper error handling with error boundaries
- ✅ Accessibility features (ARIA labels, keyboard navigation)
- ✅ JSDoc comments for documentation
- ✅ Consistent code formatting with Prettier
- ✅ ESLint with React Hooks and TypeScript rules
- ✅ Pre-commit hooks with Husky for quality control
- ✅ Type-safe props and state management
- ✅ VS Code workspace settings for optimal DX

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/miftawidaya/horror-timer-react)

1. Click the deploy button above
2. Connect your GitHub account
3. Configure custom domain (optional)
4. Deploy!

### Other Platforms

**Netlify**:

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

**GitHub Pages**: See [Vite deployment guide](https://vitejs.dev/guide/static-deploy.html)

## 🔧 Troubleshooting

### Port already in use

```bash
# Kill process on port 8080
npx kill-port 8080
```

### Dependencies installation fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors

```bash
# Ensure Node.js version is 18+
node --version

# Update dependencies
npm update
```

### Timer not starting

- Check browser console for errors
- Ensure JavaScript is enabled
- Try clearing browser cache

## ❓ FAQ

**Q: Can I customize the colors and theme?**  
A: Yes! Modify the theme colors in `tailwind.config.ts` and update the CSS variables in `index.css`.

**Q: Does this work offline?**  
A: The app is installable as a PWA (with the included manifest), but currently does not have offline support. To enable offline functionality, a service worker would need to be added.

**Q: Can I use this in commercial projects?**  
A: Yes! This project is licensed under MIT - free for personal and commercial use.

**Q: How do I change the timer duration limits?**  
A: Edit the `MIN_MINUTES` and `MAX_MINUTES` constants in `src/constants/timer.ts`.

**Q: Can I remove the horror theme?**  
A: Yes! Update the background image in `src/assets/` and modify the color scheme in Tailwind config.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ and React
