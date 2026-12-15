import { createSelector, createSlice } from '@reduxjs/toolkit';
import { barcelona } from '../data/barcelona.jsx';

const barcelonaSlice = createSlice({
    name: 'barcelonaState',
    initialState: { category: 'ALL' },
    reducers: {
        filterCategory(state, action) {
            state.category = action.payload;
        },
    },
});

export const getBarcelonaCategory = state => state.barcelonaState.category;
export const getFilteredAttractions = createSelector(getBarcelonaCategory, category => {
    if (category === 'ALL') return barcelona;
    if (category === 'excursions') return [];
    return barcelona.filter(attraction => attraction[category] === true);
});
export const getShowExcursions = state => getBarcelonaCategory(state) === 'excursions';

export const { filterCategory } = barcelonaSlice.actions;
export default barcelonaSlice.reducer;
