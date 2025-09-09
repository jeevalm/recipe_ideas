import React from 'react'
import RecipeCard from './RecipeCard'

export default function RecipeList({recipes, onView}) {
  return (
    <div className="grid">
      {recipes.map(r=> <RecipeCard key={r.id} r={r} onView={onView} />)}
    </div>
  )
}
