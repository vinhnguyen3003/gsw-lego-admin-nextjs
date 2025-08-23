import { ContextAction } from "@/types/context";

import { AppState, ContextActionType } from "./app.context";

export const reducer = (
  state: AppState,
  action: ContextAction<ContextActionType, AppState>,
): AppState => {
  switch (action.type) {
    case "SET_AUTHENTICATED":
      return {
        ...state,
        isAuthenticated: action.payload.isAuthenticated,
        systemUser: action.payload.systemUser,
      };

    default:
      return state;
  }
};
