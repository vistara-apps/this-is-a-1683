import React, { useState } from 'react'
import { useRecipes } from '../contexts/RecipeContext'
import { useUser } from '../contexts/UserContext'
import GoalSelector from '../components/GoalSelector'
import RecipeCard from '../components/RecipeCard'
import BiteSuggestionCard from '../components/BiteSuggestionCard'
import { generateRecipe } from '../services/aiService'
import { Sparkles, AlertCircle } from 'lucide-react'

const RecipeGenerator = () => {
  const [selectedGoals, setSelectedGoals] = useState([])
  const [selectedRestrictions, setSelectedRestrictions] = useState([])
  const [customGoal, setCustomGoal] = useState('')
  const [error, setError] = useState('')
  
  const { currentRecipe, setCurrentRecipe, isGenerating, setGenerating } = useRecipes()
  const { preferences, updatePreferences } = useUser()

  const wellnessGoals = [
    { id: 'energy', label: 'Energy Boost', icon: '⚡' },
    { id: 'immunity', label: 'Immune Support', icon: '🛡️' },
    { id: 'detox', label: 'Detox & Cleanse', icon: '🌿' },
    { id: 'recovery', label: 'Post-Workout', icon: '💪' },
    { id: 'focus', label: 'Mental Focus', icon: '🧠' },
    { id: 'sleep', label: 'Better Sleep', icon: '😴' },
    { id: 'digestion', label: 'Digestive Health', icon: '🌱' },
    { id: 'skin', label: 'Healthy Skin', icon: '✨' },
  ]

  const dietaryRestrictions = [
    { id: 'vegan', label: 'Vegan' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'dairy-free', label: 'Dairy-Free' },
    { id: 'nut-free', label: 'Nut-Free' },
    { id: 'low-sugar', label: 'Low Sugar' },
    { id: 'keto', label: 'Keto-Friendly' },
    { id: 'paleo', label: 'Paleo' },
  ]

  const handleGenerate = async () => {
    if (selectedGoals.length === 0 && !customGoal.trim()) {
      setError('Please select at least one wellness goal or add a custom goal.')
      return
    }

    setError('')
    setGenerating(true)

    try {
      const goals = [...selectedGoals]
      if (customGoal.trim()) {
        goals.push(customGoal.trim())
      }

      const recipe = await generateRecipe(goals, selectedRestrictions)
      setCurrentRecipe(recipe)
      
      // Update user preferences
      updatePreferences({
        wellnessGoals: selectedGoals,
        dietaryRestrictions: selectedRestrictions,
      })
    } catch (err) {
      setError('Failed to generate recipe. Please try again.')
      console.error('Recipe generation error:', err)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Generate Your Perfect Recipe
        </h1>
        <p className="text-lg text-text-secondary">
          Tell us your wellness goals and dietary preferences, and our AI will create 
          a personalized recipe just for you.
        </p>
      </div>

      {/* Recipe Generation Form */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-6">
          What are your wellness goals?
        </h2>
        
        <GoalSelector
          goals={wellnessGoals}
          selectedGoals={selectedGoals}
          onGoalChange={setSelectedGoals}
        />

        {/* Custom Goal Input */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Custom Goal (Optional)
          </label>
          <input
            type="text"
            value={customGoal}
            onChange={(e) => setCustomGoal(e.target.value)}
            placeholder="e.g., improve gut health, boost metabolism..."
            className="input-field"
          />
        </div>

        {/* Dietary Restrictions */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Dietary Preferences & Restrictions
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {dietaryRestrictions.map((restriction) => (
              <label
                key={restriction.id}
                className={`flex items-center space-x-2 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  selectedRestrictions.includes(restriction.id)
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedRestrictions.includes(restriction.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedRestrictions([...selectedRestrictions, restriction.id])
                    } else {
                      setSelectedRestrictions(selectedRestrictions.filter(id => id !== restriction.id))
                    }
                  }}
                  className="hidden"
                />
                <span className="text-sm font-medium">{restriction.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-700">{error}</span>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full mt-8 py-4 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 ${
            isGenerating
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'btn-primary'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Generating Recipe...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Generate My Recipe</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Recipe */}
      {currentRecipe && (
        <div className="space-y-6">
          <RecipeCard recipe={currentRecipe} showSaveButton={true} />
          
          {/* Complementary Bites */}
          {currentRecipe.complementaryBites && currentRecipe.complementaryBites.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Perfect Pairings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentRecipe.complementaryBites.map((bite, index) => (
                  <BiteSuggestionCard key={index} bite={bite} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default RecipeGenerator