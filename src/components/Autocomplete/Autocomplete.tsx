
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Autocomplete = ({ options }: { options: any[] }) => {
    const navigate = useNavigate()
    return (
        <div className="autocomplete">
            {options.map(({ show }) => (
                <div key={show.id} onClick={() => navigate(`/shows/${show.id}`)} className="option">
                    {show.name}
                </div>
            ))}
        </div>
    )
}

export default Autocomplete