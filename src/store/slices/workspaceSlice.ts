import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
type WorkspaceState = {
  activeLocationId: string | null;
  activeOrganizationId: string | null;
  activeOrganizationName: string | null;
};
const initialState: WorkspaceState = {
  activeLocationId: null,
  activeOrganizationId: null,
  activeOrganizationName: null,
};
const workspaceSlice = createSlice({
  name: "workspace",
  initialState,
  reducers: {
    setActiveOrganization(
      state,
      action: PayloadAction<{ id: string; name: string }>,
    ) {
      if (state.activeOrganizationId !== action.payload.id) state.activeLocationId = null;
      state.activeOrganizationId = action.payload.id;
      state.activeOrganizationName = action.payload.name;
    },
    setActiveLocation(state, action: PayloadAction<string | null>) { state.activeLocationId = action.payload; },
    clearWorkspace(state) {
      state.activeLocationId = null;
      state.activeOrganizationId = null;
      state.activeOrganizationName = null;
    },
  },
});
export const { setActiveOrganization, clearWorkspace, setActiveLocation } = workspaceSlice.actions;
export const workspaceReducer = workspaceSlice.reducer;
export const selectActiveOrganizationId = (state: RootState) =>
  state.workspace.activeOrganizationId;
