import React, { useState } from 'react'
import { Bookmark, Search, Trash2, Heart } from 'lucide-react'
import { useRecipes } from '../contexts/RecipeContext'
import { useUser } from '../contexts/UserContext'
import RecipeCard from '../components/RecipeCard'
import LoginModal from '../components/LoginModal'

const SavedRecipes = () => {
  const { savedRecipes, removeSavedRecipe } = useRecipes()
  const { isAuthenticated } = useUser()
  const [searchTerm, setSearchTerm] = useState('')
  const [showLoginModal, setShowLoginModal] = useState(false)

  const filteredRecipes = savedRecipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  if (!isAuthenticated) {
    return (
      <>
        <div className="py-16 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Save Your Favorite Recipes
          </h1>
          <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
            Sign in to save recipes and access them anytime. Build your personal collection of 
            wellness-focused juice and smoothie recipes.
          </p>
          <button
            onClick={() => setShowLoginModal(true)}
            className="btn-primary text-lg px-8 py-4"
          >
            Sign In to Save Recipes
          </button>
        </div>
        
        {showLoginModal && (
          <LoginModal onClose={() => setShowLoginModal(false)} />
        )}
      </>
    )
  }

  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Your Saved Recipes
        </h1>
        <p className="text-lg text-text-secondary">
          Your personal collection of favorite wellness recipes
        </p>
      </div>

      {savedRecipes.length > 0 && (
        <div className="card mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-text-secondary absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search your saved recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12"
            />
          </div>
        </div>
      )}

      {savedRecipes.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            No saved recipes yet
          </h2>
          <p className="text-text-secondary mb-8">
            Start by generating or discovering recipes to save your favorites
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/generate" className="btn-primary">
              Generate Recipe
            </a>
            <a href="/discover" className="btn-secondary">
              Discover Recipes
            </a>
          </div>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            No recipes match your search
          </h3>
          <p className="text-text-secondary">
            Try adjusting your search terms
          </p>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-text-primary">
              {filteredRecipes.length} Saved Recipe{filteredRecipes.length !== 1 ? 's' : ''}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredRecipes.map(recipe => (
              <div key={recipe.id} className="relative">
                <RecipeCard recipe={recipe} compact={false} />
                <button
                  onClick={() => removeSavedRecipe(recipe.id)}
                  className="absolute top-4 right-4 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  title="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SavedRecipes