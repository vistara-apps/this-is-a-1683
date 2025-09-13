import React, { createContext, useContext, useReducer, useEffect } from 'react'

const RecipeContext = createContext()

const initialState = {
  savedRecipes: [],
  communityRecipes: [],
  currentRecipe: null,
  isGenerating: false,
}

function recipeReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_RECIPE':
      return {
        ...state,
        currentRecipe: action.payload,
      }
    case 'SET_GENERATING':
      return {
        ...state,
        isGenerating: action.payload,
      }
    case 'SAVE_RECIPE':
      const newSavedRecipes = [...state.savedRecipes, action.payload]
      return {
        ...state,
        savedRecipes: newSavedRecipes,
      }
    case 'REMOVE_SAVED_RECIPE':
      return {
        ...state,
        savedRecipes: state.savedRecipes.filter(recipe => recipe.id !== action.payload),
      }
    case 'SET_COMMUNITY_RECIPES':
      return {
        ...state,
        communityRecipes: action.payload,
      }
    case 'LOAD_SAVED_RECIPES':
      return {
        ...state,
        savedRecipes: action.payload,
      }
    default:
      return state
  }
}

export function RecipeProvider({ children }) {
  const [state, dispatch] = useReducer(recipeReducer, initialState)

  useEffect(() => {
    // Load saved recipes from localStorage
    const saved = localStorage.getItem('vitalitySavedRecipes')
    if (saved) {
      dispatch({ type: 'LOAD_SAVED_RECIPES', payload: JSON.parse(saved) })
    }

    // Load community recipes (mock data for demo)
    const communityData = [
      {
        id: 'community-1',
        name: 'Green Energy Blast',
        ingredients: ['Spinach', 'Apple', 'Banana', 'Ginger', 'Coconut Water'],
        instructions: 'Blend all ingredients until smooth. Serve immediately.',
        prepTime: 5,
        goalTags: ['energy', 'detox'],
        dietaryTags: ['vegan', 'gluten-free'],
        author: 'Sarah M.',
        rating: 4.8,
        reviews: 124,
      },
      {
        id: 'community-2',
        name: 'Post-Workout Recovery',
        ingredients: ['Banana', 'Protein Powder', 'Almond Milk', 'Peanut Butter', 'Honey'],
        instructions: 'Blend until creamy. Perfect after intense workouts.',
        prepTime: 3,
        goalTags: ['recovery', 'muscle-building'],
        dietaryTags: ['vegetarian'],
        author: 'Mike R.',
        rating: 4.9,
        reviews: 89,
      },
    ]
    dispatch({ type: 'SET_COMMUNITY_RECIPES', payload: communityData })
  }, [])

  const saveRecipe = (recipe) => {
    const recipeWithId = {
      ...recipe,
      id: Date.now().toString(),
      savedAt: new Date().toISOString(),
    }
    dispatch({ type: 'SAVE_RECIPE', payload: recipeWithId })
    
    const currentSaved = JSON.parse(localStorage.getItem('vitalitySavedRecipes') || '[]')
    const updatedSaved = [...currentSaved, recipeWithId]
    localStorage.setItem('vitalitySavedRecipes', JSON.stringify(updatedSaved))
  }

  const removeSavedRecipe = (recipeId) => {
    dispatch({ type: 'REMOVE_SAVED_RECIPE', payload: recipeId })
    
    const currentSaved = JSON.parse(localStorage.getItem('vitalitySavedRecipes') || '[]')
    const updatedSaved = currentSaved.filter(recipe => recipe.id !== recipeId)
    localStorage.setItem('vitalitySavedRecipes', JSON.stringify(updatedSaved))
  }

  const setCurrentRecipe = (recipe) => {
    dispatch({ type: 'SET_CURRENT_RECIPE', payload: recipe })
  }

  const setGenerating = (isGenerating) => {
    dispatch({ type: 'SET_GENERATING', payload: isGenerating })
  }

  return (
    <RecipeContext.Provider value={{
      ...state,
      saveRecipe,
      removeSavedRecipe,
      setCurrentRecipe,
      setGenerating,
    }}>
      {children}
    </RecipeContext.Provider>
  )
}

export const useRecipes = () => {
  const context = useContext(RecipeContext)
  if (!context) {
    throw new Error('useRecipes must be used within RecipeProvider')
  }
  return context
}