import React, {useMemo, useState} from 'react'
import { sampleRecipes } from './data/sampleRecipes'
import RecipeList from './components/RecipeList'
import RecipeModal from './components/RecipeModal'

export default function App(){
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const [selected, setSelected] = useState(null)

  const tags = useMemo(()=> {
    const s = new Set()
    sampleRecipes.forEach(r=> r.tags.forEach(t=> s.add(t)))
    return Array.from(s)
  },[])

  const filtered = useMemo(()=>{
    let list = sampleRecipes.slice()
    if(search.trim()){
      const q = search.toLowerCase()
      list = list.filter(r=> r.title.toLowerCase().includes(q) || r.ingredients.some(i=> i.name.toLowerCase().includes(q)))
    }
    if(tag) list = list.filter(r=> r.tags.includes(tag))
    return list
  },[search,tag])

  return (
    <>
      <header className="header"><h1>Recipe Ideas — Basic</h1></header>
      <div className="container">
        <div className="controls">
          <input className="input" placeholder="Search title or ingredient" value={search} onChange={e=>setSearch(e.target.value)} />
          <select className="select" value={tag} onChange={e=>setTag(e.target.value)}>
            <option value="">All tags</option>
            {tags.map(t=> <option key={t} value={t}>{t}</option>)}
          </select>
          <button onClick={()=>{setSearch(''); setTag('')}} className="btn">Reset</button>
        </div>

        <RecipeList recipes={filtered} onView={r=>setSelected(r)} />

        {selected && <RecipeModal recipe={selected} onClose={()=>setSelected(null)} />}
      </div>
    </>
  )
}
