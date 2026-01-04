
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-heading font-bold text-teal-500">Travelizer</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/explore" className="text-gray-700 hover:text-teal-500 transition-colors">
            Explore
          </Link>
          <Link to="/trip-planner" className="text-gray-700 hover:text-teal-500 transition-colors">
            Plan Trip
          </Link>
          <Link to="/itineraries" className="text-gray-700 hover:text-teal-500 transition-colors">
            Itineraries
          </Link>
          <Link to="/community" className="text-gray-700 hover:text-teal-500 transition-colors">
            Community
          </Link>
        </nav>

        {/* Auth Buttons or User Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative rounded-full h-10 w-10 p-0">
                  <div className="flex items-center justify-center h-full w-full bg-teal-100 text-teal-700 rounded-full">
                    {user?.name?.[0] || <User className="h-5 w-5" />}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="cursor-pointer">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/my-trips" className="cursor-pointer">My Trips</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="cursor-pointer">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-500">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/signup">
                <Button>Sign Up</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700 hover:text-teal-500 transition-colors"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-40 pt-20 px-4 md:hidden transform transition-transform duration-300 ease-in-out",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col space-y-6 py-8">
          <Link to="/explore" className="text-lg" onClick={() => setIsMenuOpen(false)}>
            Explore
          </Link>
          <Link to="/trip-planner" className="text-lg" onClick={() => setIsMenuOpen(false)}>
            Plan Trip
          </Link>
          <Link to="/itineraries" className="text-lg" onClick={() => setIsMenuOpen(false)}>
            Itineraries
          </Link>
          <Link to="/community" className="text-lg" onClick={() => setIsMenuOpen(false)}>
            Community
          </Link>
          
          {isAuthenticated ? (
            <>
              <div className="pt-4 border-t">
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
              <Link to="/profile" className="text-lg" onClick={() => setIsMenuOpen(false)}>
                Profile
              </Link>
              <Link to="/my-trips" className="text-lg" onClick={() => setIsMenuOpen(false)}>
                My Trips
              </Link>
              <Link to="/settings" className="text-lg" onClick={() => setIsMenuOpen(false)}>
                Settings
              </Link>
              <button 
                className="text-lg text-red-500 text-left"
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col space-y-4 pt-4 border-t">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="outline" className="w-full">Login</Button>
              </Link>
              <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full">Sign Up</Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
