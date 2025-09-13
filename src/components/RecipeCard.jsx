import React from 'react'
import { Clock, Users, Heart, Star, Bookmark } from 'lucide-react'
import { useRecipes } from '../contexts/RecipeContext'
import { useUser } from '../contexts/UserContext'

const RecipeCard = ({ recipe, showSaveButton = false, compact = false }) => {
  const { saveRecipe, savedRecipes } = useRecipes()
  const { isAuthenticated } = useUser()
  
  const isSaved = savedRecipes.some(saved => saved.id === recipe.id)

  const handleSave = () => {
    if (!isAuthenticated) {
      alert('Please sign in to save recipes')
      return
    }
    
    if (!isSaved) {
      saveRecipe(recipe)
    }
  }

  const TagComponent = ({ children, variant = 'default' }) => {
    const variants = {
      default: 'bg-gray-100 text-gray-700',
      goal: 'bg-primary/10 text-primary',
      dietary: 'bg-accent/10 text-accent',
    }
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
        {children}
      </span>
    )
  }

  if (compact) {
    return (
      <div className="card hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-semibold text-text-primary">{recipe.name}</h3>
          {recipe.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-text-secondary">{recipe.rating}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.prepTime} min</span>
          </div>
          {recipe.author && (
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{recipe.author}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {recipe.goalTags?.map((tag, index) => (
            <TagComponent key={index} variant="goal">
              {tag}
            </TagComponent>
          ))}
          {recipe.dietaryTags?.map((tag, index) => (
            <TagComponent key={index} variant="dietary">
              {tag}
            </TagComponent>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-text-primary">{recipe.name}</h2>
        {showSaveButton && (
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isSaved
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      {/* Recipe Meta */}
      <div className="flex items-center space-x-6 text-text-secondary mb-6">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5" />
          <span>Prep: {recipe.prepTime} min</span>
        </div>
        {recipe.cookTime && (
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>Total: {recipe.cookTime} min</span>
          </div>
        )}
        {recipe.rating && (
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span>{recipe.rating} ({recipe.reviews} reviews)</span>
          </div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {recipe.goalTags?.map((tag, index) => (
          <TagComponent key={`goal-${index}`} variant="goal">
            {tag}
          </TagComponent>
        ))}
        {recipe.dietaryTags?.map((tag, index) => (
          <TagComponent key={`dietary-${index}`} variant="dietary">
            {tag}
          </TagComponent>
        ))}
      </div>

      {/* Ingredients */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Ingredients</h3>
        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-text-primary">{ingredient}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Instructions</h3>
        <p className="text-text-primary leading-relaxed">{recipe.instructions}</p>
      </div>

      {/* Nutritional Benefits */}
      {recipe.benefits && (
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-3">
            Wellness Benefits
          </h3>
          <p className="text-text-secondary leading-relaxed">{recipe.benefits}</p>
        </div>
      )}
    </div>
  )
}

export default RecipeCard