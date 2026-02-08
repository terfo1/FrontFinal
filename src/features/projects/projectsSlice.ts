import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "../../core/types";
import { fetchProjectsApi } from "./services/projectsApi";

type ProjectStatus = "idle" | "loading" | "succeeded" | "failed";
type ProjectFilter = "all" | "planned" | "active" | "completed";

interface ProjectsState {
  items: Project[];
  status: ProjectStatus;
  error: string | null;
  filter: ProjectFilter;
  query: string;
}

const initialState: ProjectsState = {
  items: [],
  status: "idle",
  error: null,
  filter: "all",
  query: ""
};

export const fetchProjects = createAsyncThunk("projects/fetchProjects", fetchProjectsApi);

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<ProjectFilter>) {
      state.filter = action.payload;
    },
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load projects.";
      });
  }
});

export const { setFilter, setQuery } = projectsSlice.actions;
export default projectsSlice.reducer;
