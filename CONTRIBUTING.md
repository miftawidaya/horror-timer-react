# Contributing to Horror Timer

Thank you for your interest in contributing to Horror Timer! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/horror-timer-react.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -m 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a pull request

## Development Guidelines

### Code Style

- Follow the existing code style
- Use TypeScript for all new code
- Write meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused

### TypeScript

- Use strict mode (already enabled)
- Define proper types for all props and state
- Avoid `any` type (use `unknown` if necessary)
- Use interfaces for object shapes

### Components

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use `memo` for performance optimization when needed
- Add proper accessibility attributes (ARIA labels, roles)

### Testing

- Test your changes manually before submitting
- Ensure the app builds without errors: `npm run build`
- Run linting: `npm run lint`
- Check types: `npm run type-check`

### Commit Messages

- Use clear, descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove, etc.)
- Reference issues if applicable: `Fix #123: Description`

## Pull Request Process

1. Update README.md if needed
2. Ensure all checks pass
3. Request review from maintainers
4. Address any feedback
5. Once approved, maintainers will merge

## Questions?

Feel free to open an issue for questions or discussions.

Thank you for contributing! 🎃
