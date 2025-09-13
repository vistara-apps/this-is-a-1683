import React from 'react'

const GoalSelector = ({ goals, selectedGoals, onGoalChange }) => {
  const handleGoalToggle = (goalId) => {
    if (selectedGoals.includes(goalId)) {
      onGoalChange(selectedGoals.filter(id => id !== goalId))
    } else {
      onGoalChange([...selectedGoals, goalId])
    }
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {goals.map((goal) => (
        <button
          key={goal.id}
          onClick={() => handleGoalToggle(goal.id)}
          className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
            selectedGoals.includes(goal.id)
              ? 'border-primary bg-primary/5 text-primary'
              : 'border-gray-200 hover:border-gray-300 text-text-primary'
          }`}
        >
          <div className="text-2xl mb-2">{goal.icon}</div>
          <div className="text-sm font-medium">{goal.label}</div>
        </button>
      ))}
    </div>
  )
}

export default GoalSelector