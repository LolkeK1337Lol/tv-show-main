
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { searchShows } from '../../features/shows/showsSlice'
import { useState, useEffect } from 'react'
import Autocomplete from '../Autocomplete/Autocomplete'
import Loader from '../Loader/Loader'

const SearchBar = () => {
    const [query, setQuery] = useState('')
    const dispatch = useAppDispatch()
    const { results, status } = useAppSelector(state => state.shows)

    useEffect(() => {
        if (query.length > 1) {
            dispatch(searchShows(query))
        }
    }, [query])

    return (
        <div>
            <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search for TV Show..."
            />
            {status === 'loading' && <Loader />}
            {results.length > 0 && <Autocomplete options={results} />}
        </div>
    )
}

export default SearchBar