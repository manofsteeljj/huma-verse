import { useState } from "react";
import HumaVerseLandingPage from "./imports/HumaVerseLandingPage";
import Login from "./Login";

type Page = 'landing' | 'login' | 'register' | 'dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (email: string, password: string) => {
    // Simulate successful authentication (validation happens in Login component)
    console.log('Logging in with:', email);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="w-screen h-screen overflow-auto">
      {currentPage === 'landing' && (
        <HumaVerseLandingPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'login' && (
        <Login onNavigate={handleNavigate} onLogin={handleLogin} />
      )}
      {currentPage === 'dashboard' && (
        <div className="flex items-center justify-center h-screen">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">Welcome to HumaVerse Dashboard</h1>
            <p className="text-gray-600">You are successfully logged in!</p>
            <button 
              onClick={() => {
                setIsAuthenticated(false);
                setCurrentPage('landing');
              }}
              className="px-6 py-2 bg-[#030213] text-white rounded-lg hover:bg-[#030213]/90"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}