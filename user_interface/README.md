# ResearchAI - Frontend Web Application

A modern React-based research web application similar to Perplexity, built with TypeScript and Vite. This frontend-only application provides a comprehensive UI for AI-powered research with advanced search capabilities.

## 🚀 Features

### Core Features
- **Advanced Search Interface**: Multi-line prompt input with file attachments and voice input support
- **Smart Research Results**: Display results with sources, citations, and relevance scoring
- **AI-Powered Summaries**: Comprehensive summaries with bullet points and insights
- **Authentication System**: Google OAuth and email login (UI mockup)
- **Dark/Light Mode**: Full theme switching with system preference detection

### Advanced UI Features
- **Research Workspace**: Tabbed interface with bookmarking and organization
- **Conversation History**: Save and manage research sessions
- **Saved Searches**: Quick access to frequently used queries
- **User Dashboard**: Analytics and insights about research activities
- **Responsive Design**: Mobile-first approach with desktop optimization

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS**: Modern utility-first CSS framework
- **Radix UI**: Accessible, unstyled UI components
- **React Router**: Client-side routing for single-page application
- **Lucide Icons**: Beautiful, customizable icons
- **Vite**: Fast build tool and development server

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd research-ai-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/           # Reusable React components
│   ├── Header.tsx           # Navigation header with auth
│   ├── LoginDialog.tsx      # Authentication modal
│   ├── SearchInterface.tsx  # Advanced search input
│   ├── ResearchResults.tsx  # Results display with citations
│   ├── Sidebar.tsx          # Navigation and history
│   └── ResearchWorkspace.tsx # Tabbed workspace
├── hooks/               # Custom React hooks
│   ├── useAuth.tsx          # Authentication context
│   └── useTheme.tsx         # Theme management
├── pages/               # Page components
│   └── Dashboard.tsx        # User dashboard
├── types/               # TypeScript type definitions
│   └── index.ts             # Shared interfaces
├── utils/               # Utility functions
│   └── cn.ts                # Class name utilities
├── App.tsx              # Main application component
├── main.tsx             # Entry point
└── index.css            # Global styles and Tailwind
```

## 🎨 Design Features

### Search Interface
- **Multi-line Input**: Expandable textarea for complex queries
- **File Attachments**: Support for PDFs, images, and documents
- **Quick Actions**: Pre-defined search templates
- **Advanced Options**: Time range, search depth, source filtering
- **Voice Input**: Microphone integration (UI placeholder)

### Results Display
- **AI Summary**: Comprehensive overview with key insights
- **Source Cards**: Detailed results with relevance scoring
- **Citations**: Academic-style reference formatting  
- **Interactive Elements**: Save, share, and copy functionality

### User Experience
- **Responsive Layout**: Works on mobile, tablet, and desktop
- **Keyboard Navigation**: Full keyboard accessibility
- **Loading States**: Smooth transitions and skeleton loaders
- **Error Handling**: Graceful fallbacks and user feedback

## 🔧 Customization

### Theme Customization
Modify `tailwind.config.js` to customize:
- Colors and color schemes
- Typography and fonts
- Spacing and sizing
- Component variants

### Adding New Components
1. Create component in `src/components/`
2. Export from component file
3. Import and use in parent components
4. Add TypeScript interfaces in `src/types/`

### API Integration
To connect with your backend:
1. Replace mock data in components
2. Create API service functions
3. Add real authentication logic in `useAuth.tsx`
4. Implement actual search functionality

## 🎯 Key Components

### SearchInterface
- Advanced prompt input with formatting
- File attachment system
- Search options and filters
- Quick action buttons

### ResearchResults  
- AI-generated summaries
- Source cards with metadata
- Citation management
- Interactive result actions

### Header
- User authentication status
- Theme toggle
- Navigation menu
- User profile dropdown

### Sidebar
- Conversation history
- Saved searches management
- Quick navigation
- Settings access

## 🚀 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript strict mode enabled
- ESLint configuration included
- Consistent component structure
- Proper type definitions

## 📱 Browser Support
- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## 🎉 Getting Started

1. Run `npm run dev` to start the development server
2. Open your browser to `http://localhost:5173`
3. Try the search interface with sample queries
4. Explore the authentication system (login button)
5. Test dark/light mode toggle
6. Browse the conversation history and saved searches

## 💡 Future Enhancements

### Potential Additions
- Real-time collaboration
- Export functionality (PDF, Word)
- Advanced filtering and sorting
- Integration with external APIs
- Mobile app version
- Offline support

### Backend Integration
Ready for integration with:
- REST APIs
- GraphQL endpoints  
- Real-time WebSocket connections
- Authentication providers
- Database connections

---

This project provides a complete, production-ready frontend for a research application. The modular architecture makes it easy to extend and customize for specific needs.
