import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Avatar from '@radix-ui/react-avatar';
import { Settings, LogOut, User, History, Menu, X, Compass, TrendingUp, Laptop, DollarSign, Palette, Trophy, Film, Crown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { LoginDialog } from './LoginDialog';
import { Logo } from './Logo';

interface HeaderProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ sidebarOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/50 bg-slate-800/90 backdrop-blur-xl dark:border-gray-700/50 dark:bg-slate-900/90 transition-all duration-300">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-4">
            {/* Sidebar Toggle */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <X className="h-5 w-5 text-white" />
              ) : (
                <Menu className="h-5 w-5 text-white" />
              )}
            </button>
            <button onClick={handleLogoClick} className="flex items-center space-x-3 group cursor-pointer bg-transparent border-none p-0 m-0">
              <div className="rounded-xl shadow-glow-sm group-hover:shadow-glow transition-all duration-300 group-hover:scale-105">
                <Logo size="md" />
              </div>
              <h1 className="text-2xl font-bold text-white group-hover:text-primary-300 transition-colors duration-300">
                ScrapeMind
              </h1>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {/* Discover Dropdown */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 rounded-lg transition-colors text-white">
                  <Compass className="h-5 w-5" />
                  <span className="hidden sm:inline text-sm font-medium">Discover</span>
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content className="min-w-[220px] bg-white rounded-md p-1 shadow-lg border border-gray-200 dark:bg-slate-800 dark:border-gray-700 z-50">
                  <div className="px-2 py-1.5 text-sm font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 mb-1">
                    Discover Categories
                  </div>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <TrendingUp className="w-4 h-4 mr-3 text-blue-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">For You</span>
                      <span className="text-xs text-gray-500">Personalized content</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <TrendingUp className="w-4 h-4 mr-3 text-green-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Top</span>
                      <span className="text-xs text-gray-500">Trending topics</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Laptop className="w-4 h-4 mr-3 text-purple-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Tech & Science</span>
                      <span className="text-xs text-gray-500">Latest innovations</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <DollarSign className="w-4 h-4 mr-3 text-yellow-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Finance</span>
                      <span className="text-xs text-gray-500">Markets & economy</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Palette className="w-4 h-4 mr-3 text-pink-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Arts & Culture</span>
                      <span className="text-xs text-gray-500">Creative content</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Trophy className="w-4 h-4 mr-3 text-orange-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Sports</span>
                      <span className="text-xs text-gray-500">Games & competitions</span>
                    </div>
                  </DropdownMenu.Item>

                  <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-10 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Film className="w-4 h-4 mr-3 text-red-500" />
                    <div className="flex flex-col">
                      <span className="font-medium">Entertainment</span>
                      <span className="text-xs text-gray-500">Movies, music & more</span>
                    </div>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Upgrade Button */}
            <button className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-lg transition-all duration-300 hover:scale-105 group">
              <Crown className="h-4 w-4 text-white group-hover:rotate-12 transition-transform duration-300" />
              <span className="hidden sm:inline text-sm font-medium text-white">Upgrade</span>
            </button>

            {user ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center space-x-2 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Avatar.Root className="inline-flex h-8 w-8 select-none items-center justify-center overflow-hidden rounded-full bg-gray-100 align-middle">
                      <Avatar.Image
                        className="h-full w-full rounded-[inherit] object-cover"
                        src={user.avatar}
                        alt={user.name}
                      />
                      <Avatar.Fallback className="text-gray-700 leading-1 flex h-full w-full items-center justify-center bg-white text-sm font-medium">
                        {user.name.charAt(0).toUpperCase()}
                      </Avatar.Fallback>
                    </Avatar.Root>
                  </button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                  <DropdownMenu.Content className="min-w-[220px] bg-white rounded-md p-1 shadow-lg border border-gray-200 dark:bg-slate-800 dark:border-gray-700 z-50">
                    <div className="px-2 py-1.5 text-sm font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 mb-1">
                      {user.name}
                      <div className="text-xs text-gray-500 font-normal">{user.email}</div>
                    </div>

                    <DropdownMenu.Item asChild>
                      <Link
                        to="/profile"
                        className="group text-sm rounded-sm flex items-center h-8 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white no-underline"
                      >
                        <User className="w-4 h-4 mr-2" />
                        Profile
                      </Link>
                    </DropdownMenu.Item>

                    <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-8 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                      <History className="w-4 h-4 mr-2" />
                      History
                    </DropdownMenu.Item>


                    <DropdownMenu.Item className="group text-sm rounded-sm flex items-center h-8 px-2 relative select-none outline-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenu.Item>

                    <DropdownMenu.Separator className="h-px bg-gray-200 dark:bg-gray-700 my-1" />

                    <DropdownMenu.Item 
                      className="group text-sm rounded-sm flex items-center h-8 px-2 relative select-none outline-none cursor-pointer hover:bg-red-50 hover:text-red-600 text-red-600"
                      onSelect={() => logout()}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign out
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <button
                onClick={() => setShowLoginDialog(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      <LoginDialog 
        open={showLoginDialog} 
        onOpenChange={setShowLoginDialog} 
      />
    </>
  );
};