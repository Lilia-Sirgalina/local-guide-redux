import { createSlice } from '@reduxjs/toolkit'
import { beaches } from "../data/beaches";


const allBeaches = beaches;

export const beachesSlice = createSlice({
    name: 'beachesState',

    initialState: {
        activeFilter: { key: null, value: 'ALL' },
        filteredBeaches: allBeaches,        
    },

    reducers: {        
        filterCategory: (state, action) => {
            const { key, value } = action.payload
            state.activeFilter = { key, value }

            if (value === "ALL") {
                state.filteredBeaches = allBeaches
            } else {
                state.filteredBeaches = allBeaches.filter(
                    beach => beach[key] === value
                )
            }
        },
    },
})

export const getFilteredBeaches = state => state.beachesState.filteredBeaches;
export const getActiveBeachFilter = state => state.beachesState.activeFilter;

export const { filterCategory} = beachesSlice.actions;
export default beachesSlice.reducer
