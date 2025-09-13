import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './contexts/UserContext'
import { RecipeProvider } from './contexts/RecipeContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import RecipeGenerator from './pages/RecipeGenerator'
import DiscoverPage from './pages/DiscoverPage'
import SavedRecipes from './pages/SavedRecipes'
import PremiumPage from './pages/PremiumPage'

function App() {
  return (
    <UserProvider>
      <RecipeProvider>
        <div className="min-h-screen bg-bg">
          <Navbar />
          <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/generate" element={<RecipeGenerator />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/saved" element={<SavedRecipes />} />
              <Route path="/premium" element={<PremiumPage />} />
            </Routes>
          </main>
        </div>
      </RecipeProvider>
    </UserProvider>
  )
}

export default App