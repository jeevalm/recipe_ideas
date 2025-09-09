import React from 'react'

export default function RecipeModal({recipe, onClose}) {
  if(!recipe) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h2>{recipe.title}</h2>
          <button onClick={onClose} className="btn">Close</button>
        </div>
        <div className="small" style={{marginTop:6}}>{recipe.time} min • {recipe.servings} servings</div>
        <h4 style={{marginTop:12}}>Ingredients</h4>
        <ul>
          {recipe.ingredients.map((ing,i)=>(<li key={i}>{ing.name} — <span className="small">{ing.qty}</span></li>))}
        </ul>
        <h4>Steps</h4>
        <ol>
          {recipe.steps.map((s,i)=>(<li key={i}>{s}</li>))}
        </ol>
      </div>
    </div>
  )
}
