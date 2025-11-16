"use client";
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/button';
import { LogOut, CheckSquare } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { 
  Navbar as MotionNavbar, 
  NavBody, 
  NavItems, 
  MobileNav, 
  MobileNavHeader, 
  MobileNavMenu, 
  MobileNavToggle,
  NavbarButton 
} from '@/components/ui/resizable-navbar'; // Adjust import path as needed

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const [, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation('/login');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { name: 'My Tasks', link: '/todos' },
    { name: 'Profile', link: '/profile' },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <MotionNavbar className="top-4">
        <NavBody className="justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-2 z-20">
            <CheckSquare className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              TaskFlow
            </span>
          </div>

          {/* Navigation Items */}
          <NavItems 
            items={navItems} 
            className="flex-1 justify-center"
          />

          {/* User Actions */}
          <div className="flex items-center gap-3 z-20">
            <ThemeToggle />
            {user && (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  {user.name}
                </span>
                <NavbarButton
                  onClick={handleLogout}
                  variant="secondary"
                  className="gap-2 hover:bg-destructive/10 hover:text-destructive transition-colors text-sm"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                
                </NavbarButton>
              </div>
            )}
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <div className="flex items-center gap-2">
              <CheckSquare className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                TaskFlow
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <MobileNavToggle 
                isOpen={isMobileMenuOpen} 
                onClick={toggleMobileMenu} 
              />
            </div>
          </MobileNavHeader>

          <MobileNavMenu 
            isOpen={isMobileMenuOpen} 
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {/* User Info */}
            {user && (
              <div className="w-full px-2 py-3 mb-4 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">Signed in as</p>
                <p className="font-semibold text-foreground">{user.name}</p>
              </div>
            )}

            {/* Mobile Navigation Items */}
            <div className="w-full space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="flex w-full px-4 py-3 text-base font-medium rounded-lg hover:bg-muted transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Logout */}
            {user && (
              <div className="w-full pt-4 mt-4 border-t border-border">
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start gap-3 h-12 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  data-testid="button-logout-mobile"
                >
                  <LogOut className="w-4 h-4" />
                  
                </Button>
              </div>
            )}
          </MobileNavMenu>
        </MobileNav>
      </MotionNavbar>

      {/* Spacer for fixed navbar */}
      <div className="h-24 lg:h-28" />
    </>
  );
}