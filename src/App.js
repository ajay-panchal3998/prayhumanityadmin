import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast';
import MainNavigation from './components/mainNavigation/MainNavigation'
import { useSelector } from 'react-redux';

const App = () => {
  const themeMode = useSelector((state) => state.Theme.themeMode);

  useEffect(() => {
    document.documentElement.setAttribute('dark-theme', themeMode);
  }, [themeMode]);

  return (
    <>
      <MainNavigation />
      <Toaster />
    </>
  )
}

export default App;