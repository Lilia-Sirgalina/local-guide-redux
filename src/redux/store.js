import { configureStore } from '@reduxjs/toolkit'
import beachesState from './beachesSlice'
import restaurantsState from './restaurantsSlice'
import barcelonaState from './barcelonaSlice'

export const store = configureStore({
  reducer: {
    beachesState,
    restaurantsState,
    barcelonaState
  },
})
