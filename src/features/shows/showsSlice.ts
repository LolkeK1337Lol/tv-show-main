
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchShows, fetchShowById } from './showsAPI'

export const searchShows = createAsyncThunk('shows/search', async (query: string) => {
    return await fetchShows(query)
})

export const getShow = createAsyncThunk('shows/get', async (id: string) => {
    return await fetchShowById(id)
})

const showsSlice = createSlice({
    name: 'shows',
    initialState: {
        results: [],
        selectedShow: null,
        status: 'idle'
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(searchShows.pending, state => {
                state.status = 'loading'
            })
            .addCase(searchShows.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.results = action.payload
            })
            .addCase(getShow.fulfilled, (state, action) => {
                state.selectedShow = action.payload
            })
    }
})

export default showsSlice.reducer