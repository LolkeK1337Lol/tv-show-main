import { useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { getShow } from '../../features/shows/showsSlice'
import Loader from '../../components/Loader/Loader'
import './ShowPage.css'

export default function ShowPage() {
    const { id } = useParams()
    const dispatch = useAppDispatch()
    const { selectedShow, status } = useAppSelector(state => state.shows)

    useEffect(() => {
        if (id) {
            dispatch(getShow(id))
        }
    }, [id, dispatch])

    if (!selectedShow || status === 'loading') return <Loader />

    return (
        <div className="show-details">
            <h2>{selectedShow.name}</h2>
            <img
                src={selectedShow.image?.original || 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={selectedShow.name}
            />
            <div
                className="summary"
                dangerouslySetInnerHTML={{ __html: selectedShow.summary || 'No description' }}
            />
            <div className="show-meta">
                <p><strong>Genres:</strong> {selectedShow.genres?.join(', ')}</p>
                <p><strong>Language:</strong> {selectedShow.language}</p>
                <p><strong>Premiered:</strong> {selectedShow.premiered}</p>
                <p><strong>Rating:</strong> {selectedShow.rating?.average || 'N/A'}</p>
            </div>
        </div>
    )
}