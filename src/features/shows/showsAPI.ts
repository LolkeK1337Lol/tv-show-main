
import axios from 'axios'

const API = 'https://api.tvmaze.com/search/shows?q='
const SHOW_API = 'https://api.tvmaze.com/shows/'

export const fetchShows = async (query: string) => {
    const response = await axios.get(`${API}${query}`)
    return response.data
}

export const fetchShowById = async (id: string) => {
    const response = await axios.get(`${SHOW_API}${id}`)
    return response.data
}