import { configureStore } from '@reduxjs/toolkit';
import flowReducer from '../slice/flowSlice';

const store = configureStore({
  reducer: {
    flows: flowReducer, 
  },
});

export default store;