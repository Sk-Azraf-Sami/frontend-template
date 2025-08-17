# Frontend Template

A modern React TypeScript frontend template with internationalization, Redux Toolkit, and Tailwind CSS. This template provides a solid foundation for building scalable React applications with best practices and modern tooling.

## 🚀 Features

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **i18next** for internationalization
- **Redux Toolkit** for state management
- **ESLint** for code linting
- **Docker** support for containerized development
- **Path aliases** for clean imports
- **RBAC** (Role-Based Access Control) constants
- **API endpoints** management
- **Custom hooks** for localization

## 📁 Project Structure

```
src/
├── assets/                 # Static assets (images, icons)
├── common/                 # Shared utilities and configurations
│   ├── apis/              # API configurations
│   ├── constants/         # Application constants
│   ├── hooks/             # Custom React hooks
│   ├── interfaces/        # TypeScript interfaces
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
├── components/            # Reusable UI components
│   ├── error/            # Error handling components
│   ├── layouts/          # Layout components
│   └── partials/         # Partial components
├── config/               # Application configuration
├── features/             # Feature-based components
├── locales/              # Internationalization files
│   └── en/              # English translations
├── pages/                # Page components
├── providers/            # Context providers
├── routes/               # Routing configuration
├── store/                # Redux store configuration
└── styles/               # Global styles
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend-template
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Docker Development

You can also run the application using Docker:

```bash
cd docker
docker-compose up
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🌍 Internationalization

The template uses i18next for internationalization. Translation files are located in [`src/locales/`](src/locales/):

```typescript
// Usage example
import { useLocales } from 'common/hooks/useLocales.hook';
import { I18_MAIN_KEYS } from 'common/constants';

const { locale } = useLocales(I18_MAIN_KEYS.WELCOME_TEXT);
console.log(locale.title); // "Welcome to Home Page"
```

### Adding New Languages

1. Create a new folder in [`src/locales/`](src/locales/) (e.g., `fr` for French)
2. Add translation files following the structure in [`src/locales/en/`](src/locales/en/)
3. Update the language constants in [`src/common/constants/i18n.constant.ts`](src/common/constants/i18n.constant.ts)
4. Configure the new language in [`src/config/i18n.ts`](src/config/i18n.ts)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=your_api_base_url
VITE_ENV=development
VITE_RBAC_STATUS=active
```

### Path Aliases

The template automatically generates path aliases for all directories in the [`src/`](src/) folder. You can import using clean paths:

```typescript
import { useLocales } from 'common/hooks/useLocales.hook';
import { API_ENDPOINTS } from 'common/constants';
```

## 🎨 Styling

The project uses Tailwind CSS for styling. The configuration is handled through the [`@tailwindcss/vite`](package.json) plugin.

Global styles are defined in [`src/styles/index.css`](src/styles/index.css):

```css
@import "tailwindcss";
```

## 🏗️ Architecture Patterns

### Constants Organization

Constants are organized by category in [`src/common/constants/`](src/common/constants/):
- [`api-endpoints.constant.ts`](src/common/constants/api-endpoints.constant.ts) - API endpoint definitions
- [`i18n.constant.ts`](src/common/constants/i18n.constant.ts) - Internationalization constants
- [`rbac.constant.ts`](src/common/constants/rbac.constant.ts) - Role-based access control
- [`magic-number.constant.ts`](src/common/constants/magic-number.constant.ts) - Numeric constants

### Custom Hooks

Custom hooks are located in [`src/common/hooks/`](src/common/hooks/):
- [`useLocales.hook.ts`](src/common/hooks/useLocales.hook.ts) - Internationalization hook

### Type Definitions

TypeScript types are organized in [`src/common/types/`](src/common/types/):
- [`redux.d.ts`](src/common/types/redux.d.ts) - Redux store types
- [`i18n.d.ts`](src/common/types/i18n.d.ts) - Internationalization types
- [`global.d.ts`](src/common/types/global.d.ts) - Global type definitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Useful Links

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [i18next Documentation](https://www.i18next.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)