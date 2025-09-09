import React from 'react'

export default function RecipeCard({r, onView}) {
  return (
    <article className="card">
      <h3>{r.title}</h3>
      <div className="small">{r.time} min • {r.servings} servings</div>
      <p style={{marginTop:8}}>{r.ingredients.slice(0,3).map(i=>i.name).join(', ')}{r.ingredients.length>3?'...':''}</p>
      <div style={{marginTop:12,display:'flex',gap:8}}>
        <button className="btn" onClick={()=>onView(r)}>View</button>
      </div>
    </article>
  )
}
