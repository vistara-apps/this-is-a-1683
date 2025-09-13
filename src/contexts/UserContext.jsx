import React, { createContext, useContext, useReducer, useEffect } from 'react'

const UserContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  preferences: {
    wellnessGoals: [],
    dietaryRestrictions: [],
  },
  isPremium: false,
}

function userReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      }
    case 'LOGOUT':
      return {
        ...initialState,
      }
    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        preferences: {
          ...state.preferences,
          ...action.payload,
        },
      }
    case 'SET_PREMIUM':
      return {
        ...state,
        isPremium: action.payload,
      }
    default:
      return state
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState)

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('vitalityUser')
    const savedPreferences = localStorage.getItem('vitalityPreferences')
    const savedPremium = localStorage.getItem('vitalityPremium')

    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) })
    }
    if (savedPreferences) {
      dispatch({ type: 'UPDATE_PREFERENCES', payload: JSON.parse(savedPreferences) })
    }
    if (savedPremium) {
      dispatch({ type: 'SET_PREMIUM', payload: JSON.parse(savedPremium) })
    }
  }, [])

  const login = (userData) => {
    dispatch({ type: 'SET_USER', payload: userData })
    localStorage.setItem('vitalityUser', JSON.stringify(userData))
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('vitalityUser')
    localStorage.removeItem('vitalityPreferences')
    localStorage.removeItem('vitalityPremium')
  }

  const updatePreferences = (preferences) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: preferences })
    localStorage.setItem('vitalityPreferences', JSON.stringify({
      ...state.preferences,
      ...preferences,
    }))
  }

  const setPremium = (isPremium) => {
    dispatch({ type: 'SET_PREMIUM', payload: isPremium })
    localStorage.setItem('vitalityPremium', JSON.stringify(isPremium))
  }

  return (
    <UserContext.Provider value={{
      ...state,
      login,
      logout,
      updatePreferences,
      setPremium,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}