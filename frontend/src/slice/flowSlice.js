import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/flows";

export const fetchFlows = createAsyncThunk("flows/fetchFlows", async (_, thunkAPI) => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
    
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchFlowById = createAsyncThunk("flows/fetchFlowById", async (id, thunkAPI) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const createFlow = createAsyncThunk("flows/createFlow", async (flowData, thunkAPI) => {
  try {
    const response = await axios.post(API_URL, flowData);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});


export const updateFlow = createAsyncThunk("flows/updateFlow", async (flowData, thunkAPI) => {
  try {
    const response = await axios.put(`${API_URL}/${flowData._id}`, flowData);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const deleteFlow = createAsyncThunk("flows/deleteFlow", async (id, thunkAPI) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

const flowSlice = createSlice({
  name: "flows",
  initialState: {
    flows: [],
    currentFlow: null,
    status: "idle",
    error: null,
  },
  reducers: {
  clearCurrentFlow: (state) => {
      state.currentFlow = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFlows.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFlows.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.flows = action.payload;
      })
      .addCase(fetchFlows.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(fetchFlowById.pending, (state) => {
        state.status = "loading";
        state.currentFlow = null;
      })
      .addCase(fetchFlowById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentFlow = action.payload;
      })
      .addCase(fetchFlowById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(createFlow.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createFlow.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.flows.push(action.payload);
      })
      .addCase(createFlow.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(updateFlow.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateFlow.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.flows = state.flows.map((f) =>
          f._id === action.payload._id ? action.payload : f
        );
        state.currentFlow = action.payload;
      })
      .addCase(updateFlow.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(deleteFlow.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteFlow.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.flows = state.flows.filter((f) => f._id !== action.payload);
      })
      .addCase(deleteFlow.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearCurrentFlow } = flowSlice.actions;
export default flowSlice.reducer;
