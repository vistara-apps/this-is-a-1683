import React from 'react'
import { ExternalLink, Clock } from 'lucide-react'

const BiteSuggestionCard = ({ bite }) => {
  return (
    <div className="card">
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-semibold text-text-primary">{bite.name}</h4>
        {bite.link && (
          <a
            href={bite.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-text-secondary hover:text-primary transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <p className="text-text-secondary text-sm mb-3 leading-relaxed">
        {bite.description}
      </p>

      {bite.prepTime && (
        <div className="flex items-center space-x-2 text-sm text-text-secondary mb-3">
          <Clock className="w-4 h-4" />
          <span>{bite.prepTime} min prep</span>
        </div>
      )}

      {bite.ingredients && (
        <div>
          <h5 className="text-sm font-medium text-text-primary mb-2">Key Ingredients:</h5>
          <div className="flex flex-wrap gap-1">
            {bite.ingredients.slice(0, 3).map((ingredient, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {ingredient}
              </span>
            ))}
            {bite.ingredients.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                +{bite.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default BiteSuggestionCard