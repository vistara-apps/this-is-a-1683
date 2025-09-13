import React, { useState } from 'react'
import { Search, Filter, Star } from 'lucide-react'
import { useRecipes } from '../contexts/RecipeContext'
import RecipeCard from '../components/RecipeCard'

const DiscoverPage = () => {
  const { communityRecipes } = useRecipes()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All Recipes' },
    { id: 'energy', label: 'Energy Boost' },
    { id: 'immunity', label: 'Immune Support' },
    { id: 'recovery', label: 'Post-Workout' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'high-rated', label: 'Top Rated' },
  ]

  const filteredRecipes = communityRecipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = selectedFilter === 'all' ||
                         recipe.goalTags?.includes(selectedFilter) ||
                         recipe.dietaryTags?.includes(selectedFilter) ||
                         (selectedFilter === 'high-rated' && recipe.rating >= 4.5)
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Discover Community Recipes
        </h1>
        <p className="text-lg text-text-secondary">
          Explore recipes shared by our vibrant wellness community
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-text-secondary absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search recipes or ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-text-secondary" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="input-field min-w-48"
            >
              {filters.map(filter => (
                <option key={filter.id} value={filter.id}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedFilter === filter.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Recipe */}
      {communityRecipes.length > 0 && selectedFilter === 'all' && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Featured Recipe
          </h2>
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6">
            <RecipeCard recipe={communityRecipes[0]} compact={false} />
          </div>
        </div>
      )}

      {/* Recipe Grid */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-text-primary">
            {selectedFilter === 'all' ? 'All Recipes' : `${filters.find(f => f.id === selectedFilter)?.label} Recipes`}
          </h2>
          <span className="text-text-secondary">
            {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
          </span>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} compact={true} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No recipes found
            </h3>
            <p className="text-text-secondary">
              Try adjusting your search terms or filters
            </p>
          </div>
        )}
      </div>

      {/* Community Stats */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">1,247</div>
          <div className="text-text-secondary">Community Recipes</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">4.8</div>
          <div className="text-text-secondary flex items-center justify-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span>Average Rating</span>
          </div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">89k</div>
          <div className="text-text-secondary">Happy Users</div>
        </div>
      </div>
    </div>
  )
}

export default DiscoverPage