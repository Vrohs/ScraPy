// import { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './components/AuthProvider';
// import { useTheme } from './hooks/useTheme';
// import { Header } from './components/Header';
// import { Sidebar } from './components/Sidebar';
// import { SearchInterface } from './components/SearchInterface';
// import { ResearchResults } from './components/ResearchResults';
// import type { ResearchQuery } from './types';

// interface ChatHistory {
//   id: string;
//   title: string;
//   timestamp: Date;
//   preview: string;
// }

// interface HomePageProps {
//   onNewSearch: (query: string) => void;
// }

// const HomePage: React.FC<HomePageProps> = ({ onNewSearch }) => {
//   const [currentQuery, setCurrentQuery] = useState<ResearchQuery | null>(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSearch = async (query: string) => {
//     onNewSearch(query);
//     setIsLoading(true);

//     await new Promise(resolve => setTimeout(resolve, 2000));

//     const mockQuery: ResearchQuery = {
//       id: Date.now().toString(),
//       query,
//       timestamp: new Date(),
//       results: [],
//       summary: `Research results for: ${query}`,
//       sources: []
//     };

//     setCurrentQuery(mockQuery);
//     setIsLoading(false);
//   };

//   return (
//     <main className="min-h-[calc(100vh-4rem)]">
//       <div className="max-w-6xl mx-auto p-4">
//         {!currentQuery && !isLoading ? (
//           <div className="flex flex-col items-center justify-center min-h-[600px] px-6">
//             <div className="text-center mb-8">
//               <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow shadow-glow floating">
//                 <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//                 </svg>
//               </div>
//               <h1 className="text-5xl font-bold mb-4 text-white">
//                 What would you like to scrape?
//               </h1>
//               <p className="text-xl text-gray-400 dark:text-gray-300 max-w-2xl mx-auto">
//                 Extract data from any website or perform intelligent research with comprehensive analysis and source citations.
//               </p>
//             </div>

//             <SearchInterface onSearch={handleSearch} isLoading={isLoading} />

//             <div className="mt-12 text-center w-full">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
//                 <div className="card-animated p-8 bg-gradient-to-br from-white via-primary-50/50 to-primary-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-primary-200/50 dark:border-gray-600 group">
//                   <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
//                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                   </div>
//                   <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Smart Scraping</h3>
//                   <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Advanced AI-powered data extraction with intelligent parsing</p>
//                 </div>

//                 <div className="card-animated p-8 bg-gradient-to-br from-white via-gray-50/50 to-gray-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-600 group">
//                   <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
//                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                   </div>
//                   <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Clean Data</h3>
//                   <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Structured, clean data extraction from any website or source</p>
//                 </div>

//                 <div className="card-animated p-8 bg-gradient-to-br from-white via-primary-50/50 to-primary-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-primary-200/50 dark:border-gray-600 group">
//                   <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
//                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
//                     </svg>
//                   </div>
//                   <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Export & Analyze</h3>
//                   <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Export scraped data in multiple formats and analyze trends</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="p-6 space-y-6">
//             <div className="max-w-4xl mx-auto">
//               <SearchInterface onSearch={handleSearch} isLoading={isLoading} />
//             </div>

//             {(currentQuery || isLoading) && (
//               <ResearchResults
//                 query={currentQuery!}
//                 isLoading={isLoading}
//               />
//             )}
//           </div>
//         )}
//       </div>
//     </main>
//   );
// };

// function App() {
//   useTheme();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [chatHistory, setChatHistory] = useState<ChatHistory[]>([
//     {
//       id: '1',
//       title: 'AI Research Discussion',
//       timestamp: new Date(Date.now() - 86400000),
//       preview: 'What are the latest developments in AI research?'
//     },
//     {
//       id: '2',
//       title: 'Climate Change Data',
//       timestamp: new Date(Date.now() - 172800000),
//       preview: 'Climate change mitigation strategies and their effectiveness'
//     }
//   ]);
//   const [currentChatId, setCurrentChatId] = useState<string | undefined>();

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   const handleNewChat = () => {
//     setCurrentChatId(undefined);
//     setSidebarOpen(false);
//   };

//   const handleSelectChat = (chatId: string) => {
//     setCurrentChatId(chatId);
//     setSidebarOpen(false);
//   };

//   const handleDeleteChat = (chatId: string) => {
//     setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
//     if (currentChatId === chatId) {
//       setCurrentChatId(undefined);
//     }
//   };

//   const handleRenameChat = (chatId: string, newTitle: string) => {
//     setChatHistory(prev =>
//       prev.map(chat =>
//         chat.id === chatId ? { ...chat, title: newTitle } : chat
//       )
//     );
//   };

//   const handleNewSearch = (query: string) => {
//     const newChat: ChatHistory = {
//       id: Date.now().toString(),
//       title: query.slice(0, 50) + (query.length > 50 ? '...' : ''),
//       timestamp: new Date(),
//       preview: query
//     };
//     setChatHistory(prev => [newChat, ...prev]);
//     setCurrentChatId(newChat.id);
//   };

//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-h-screen transition-all duration-500">
//           <Header
//             sidebarOpen={sidebarOpen}
//             toggleSidebar={toggleSidebar}
//           />

//           <div className="flex">
//             <Sidebar
//               isOpen={sidebarOpen}
//               onToggle={toggleSidebar}
//               onNewChat={handleNewChat}
//               chatHistory={chatHistory}
//               currentChatId={currentChatId}
//               onSelectChat={handleSelectChat}
//               onDeleteChat={handleDeleteChat}
//               onRenameChat={handleRenameChat}
//             />

//             <div className="flex-1 lg:ml-80 transition-all duration-300">
//               <Routes>
//                 <Route path="/" element={<HomePage onNewSearch={handleNewSearch} />} />
//                 <Route path="/profile" element={<div className="p-8 max-w-4xl mx-auto"><h1 className="text-3xl font-bold text-white mb-4">User Profile</h1><p className="text-gray-300">Profile page coming soon...</p></div>} />
//                 <Route path="/scrapemind" element={<Navigate to="/" replace />} />
//                 <Route path="*" element={<Navigate to="/" replace />} />
//               </Routes>
//             </div>
//           </div>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;



import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/AuthProvider';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SearchInterface } from './components/SearchInterface';
import { ResearchResults } from './components/ResearchResults';
import type { ResearchQuery } from './types';
import axios from 'axios';

interface ChatHistory {
  id: string;
  title: string;
  timestamp: Date;
  preview: string;
}

interface HomePageProps {
  onNewSearch: (query: string) => void;
}

const API_URL = 'http://127.0.0.1:8000';

const HomePage: React.FC<HomePageProps> = ({ onNewSearch }) => {
  const [currentQuery, setCurrentQuery] = useState<ResearchQuery | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (query: string) => {
    onNewSearch(query);
    setIsLoading(true);

    try {
      await axios.get(`${API_URL}/scrape`);


      const response = await axios.get(`${API_URL}/data?format=json`);
      const scrapedData = response.data;

      const mockQuery: ResearchQuery = {
        id: Date.now().toString(),
        query,
        timestamp: new Date(),
        results: scrapedData,
        summary: `Scraped data from engine Main Page for demo: ${query}`,
        sources: ['https://en.wikipedia.org/wiki/Main_Page']
      };

      setCurrentQuery(mockQuery);
    } catch (error) {
      console.error('Error during scraping or fetching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto p-4">
        {!currentQuery && !isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[600px] px-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow shadow-glow floating">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h1 className="text-5xl font-bold mb-4 text-white">
                What would you like to scrape?
              </h1>
              <p className="text-xl text-gray-400 dark:text-gray-300 max-w-2xl mx-auto">
                Extract data from any website or perform intelligent research with comprehensive analysis and source citations.
              </p>
            </div>

            <SearchInterface onSearch={handleSearch} isLoading={isLoading} />

            <div className="mt-12 text-center w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="card-animated p-8 bg-gradient-to-br from-white via-primary-50/50 to-primary-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-primary-200/50 dark:border-gray-600 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Smart Scraping</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Advanced AI-powered data extraction with intelligent parsing</p>
                </div>

                <div className="card-animated p-8 bg-gradient-to-br from-white via-gray-50/50 to-gray-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-600 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Clean Data</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Structured, clean data extraction from any website or source</p>
                </div>

                <div className="card-animated p-8 bg-gradient-to-br from-white via-primary-50/50 to-primary-100/50 dark:from-secondary-800 dark:via-secondary-700 dark:to-secondary-800 rounded-xl shadow-lg border border-primary-200/50 dark:border-gray-600 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-glow-sm">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Export & Analyze</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Export scraped data in multiple formats and analyze trends</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div className="max-w-4xl mx-auto">
              <SearchInterface onSearch={handleSearch} isLoading={isLoading} />
            </div>

            {(currentQuery || isLoading) && (
              <ResearchResults
                query={currentQuery!}
                isLoading={isLoading}
              />
            )}
          </div>
        )}
      </div>
    </main>
  );
};

function App() {
  useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([
    {
      id: '1',
      title: 'AI Research Discussion',
      timestamp: new Date(Date.now() - 86400000),
      preview: 'What are the latest developments in AI research?'
    },
    {
      id: '2',
      title: 'Climate Change Data',
      timestamp: new Date(Date.now() - 172800000),
      preview: 'Climate change mitigation strategies and their effectiveness'
    }
  ]);
  const [currentChatId, setCurrentChatId] = useState<string | undefined>();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleNewChat = () => {
    setCurrentChatId(undefined);
    setSidebarOpen(false);
  };

  const handleSelectChat = (chatId: string) => {
    setCurrentChatId(chatId);
    setSidebarOpen(false);
  };

  const handleDeleteChat = (chatId: string) => {
    setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
    if (currentChatId === chatId) {
      setCurrentChatId(undefined);
    }
  };

  const handleRenameChat = (chatId: string, newTitle: string) => {
    setChatHistory(prev =>
      prev.map(chat =>
        chat.id === chatId ? { ...chat, title: newTitle } : chat
      )
    );
  };

  const handleNewSearch = (query: string) => {
    const newChat: ChatHistory = {
      id: Date.now().toString(),
      title: query.slice(0, 50) + (query.length > 50 ? '...' : ''),
      timestamp: new Date(),
      preview: query
    };
    setChatHistory(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen transition-all duration-500">
          <Header
            sidebarOpen={sidebarOpen}
            toggleSidebar={toggleSidebar}
          />

          <div className="flex">
            <Sidebar
              isOpen={sidebarOpen}
              onToggle={toggleSidebar}
              onNewChat={handleNewChat}
              chatHistory={chatHistory}
              currentChatId={currentChatId}
              onSelectChat={handleSelectChat}
              onDeleteChat={handleDeleteChat}
              onRenameChat={handleRenameChat}
            />

            <div className="flex-1 lg:ml-80 transition-all duration-300">
              <Routes>
                <Route path="/" element={<HomePage onNewSearch={handleNewSearch} />} />
                <Route path="/profile" element={<div className="p-8 max-w-4xl mx-auto"><h1 className="text-3xl font-bold text-white mb-4">User Profile</h1><p className="text-gray-300">Profile page coming soon...</p></div>} />
                <Route path="/scrapemind" element={<Navigate to="/" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;