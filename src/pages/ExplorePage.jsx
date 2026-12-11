import { useEffect, useState } from 'react'
import Card from '../components/ui/Card'
import Field from '../components/ui/Field'
import Status from '../components/ui/Status'
import PlaceCard from '../components/features/PlaceCard'
import { useDebounce } from '../hooks/useDebounce'
import { useFavourites } from '../hooks/useFavourites'
import { useVisit } from '../hooks/useVisit'
import { CATEGORIES, PLACES } from '../data/places'

export default function ExplorePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name')
  const [savedOnly, setSavedOnly] = useState(false)
  const debounced = useDebounce(query)
  const { ids, toggle } = useFavourites()
  const { addEvent } = useVisit()

  // Derived during render, never stored in state.
  const q = debounced.trim().toLowerCase()
  const visible = PLACES
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => !savedOnly || ids.includes(p.id))
    .filter((p) => !q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : a.category.localeCompare(b.category) || a.name.localeCompare(b.name)))

  useEffect(() => {
    if (q.length >= 3) addEvent('search', q)
  }, [q, addEvent])

  return (
    <Card title="Search City Walk">
      <div className="form-grid">
        <Field label="Search places" type="search" placeholder="arena, tower, boulevard…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Field as="select" label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </Field>
        <Field as="select" label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Name</option>
          <option value="category">Category</option>
        </Field>
        <label className="check"><input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} /> Saved only</label>
      </div>
      <p className="muted" role="status">{visible.length} place{visible.length === 1 ? '' : 's'} found</p>
      {visible.length === 0
        ? <Status kind="empty" message="No places match. Try a shorter search, or clear the category filter." />
        : <div className="grid">{visible.map((p) => <PlaceCard key={p.id} place={p} isFavourite={ids.includes(p.id)} onToggleFavourite={toggle} />)}</div>}
    </Card>
  )
}
