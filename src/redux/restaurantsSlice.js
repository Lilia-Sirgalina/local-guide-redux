import { createSlice } from '@reduxjs/toolkit'
import { restaurants } from "../data/restaurants";


const allRestaurants = restaurants;

export const restaurantsSlice = createSlice({
    name: 'restaurantsState',

    initialState: {
        activeFilter: { key: null, value: 'ALL' },
        filteredRestaurants: allRestaurants,        
    },

    reducers: {        
        filterCategory: (state, action) => {
            const { key, value } = action.payload
            state.activeFilter = { key, value }

            if (value === "ALL") {
                state.filteredRestaurants = allRestaurants
            } else {
                state.filteredRestaurants = allRestaurants.filter(
                    restaurant => restaurant[key] === value
                )
            }
        },
    },
})

export const getFilteredRestaurants = state => state.restaurantsState.filteredRestaurants;
export const getActiveRestaurantFilter = state => state.restaurantsState.activeFilter;

export const { filterCategory} = restaurantsSlice.actions;
export default restaurantsSlice.reducer
