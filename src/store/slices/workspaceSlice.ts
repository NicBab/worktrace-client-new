import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
type WorkspaceState = {
  activeOrganizationId: string | null;
  activeOrganizationName: string | null;
};
const initialState: WorkspaceState = {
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
      state.activeOrganizationId = action.payload.id;
      state.activeOrganizationName = action.payload.name;
    },
    clearWorkspace(state) {
      state.activeOrganizationId = null;
      state.activeOrganizationName = null;
    },
  },
});
export const { setActiveOrganization, clearWorkspace } = workspaceSlice.actions;
export const workspaceReducer = workspaceSlice.reducer;
export const selectActiveOrganizationId = (state: RootState) =>
  state.workspace.activeOrganizationId;
