import React, { useState, useCallback, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';
import type { User } from './types';

enum Page {
  Login,
  SignUp,
  Dashboard,
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Login);
  const [user, setUser] = useState<User | null>(null);

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);
  
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    navigateTo(Page.Dashboard);
  };
  
  const handleLogout = () => {
      setUser(null);
      navigateTo(Page.Login);
  }

  useEffect(() => {
    // This is a mock to simulate a user session.
    // In a real app, you'd check for a token in localStorage.
    const mockUser: User = {
      name: "Ravi Kumar",
      email: "ravi.k@example.com",
      role: "patient"
    };
    // To test the dashboard directly, uncomment the following lines:
    // setUser(mockUser);
    // setCurrentPage(Page.Dashboard);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Login:
        return <LoginPage onLoginSuccess={handleLoginSuccess} onNavigateToSignUp={() => navigateTo(Page.SignUp)} />;
      case Page.SignUp:
        return <SignUpPage onSignUpSuccess={handleLoginSuccess} onNavigateToLogin={() => navigateTo(Page.Login)} />;
      case Page.Dashboard:
        return user ? <DashboardPage user={user} onLogout={handleLogout} /> : <LoginPage onLoginSuccess={handleLoginSuccess} onNavigateToSignUp={() => navigateTo(Page.SignUp)} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} onNavigateToSignUp={() => navigateTo(Page.SignUp)} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderPage()}
    </div>
  );
};

export default App;