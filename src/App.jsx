import React, { useState } from 'react';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';

function App() {
  const [currentView, setCurrentView] = useState('login');

  const renderView = () => {
    console.log(currentView);
    switch (currentView) {
      case 'login':
        return (
          <Login
            onSwitch={() => setCurrentView('signup')}
            onForgotPassword={() => setCurrentView('forgot-password')}
          />
        );
      case 'signup':
        return <Signup onSwitch={() => setCurrentView('login')} />;
      case 'forgot-password':
        return (
          <ForgotPassword
            onBack={() => setCurrentView('login')}
            onResetSent={() => setCurrentView('reset-password')}
          />
        );
      case 'reset-password':
        return <ResetPassword onLogin={() => setCurrentView('login')} />;
      default:
        return <Login />;
    }
  };

  return (
    <>
      {renderView()}
    </>
  );
}

export default App;
