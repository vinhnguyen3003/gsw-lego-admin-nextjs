"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from "react";

import { SystemUserType } from "@/types/auth/auth.type";
import { ContextAction } from "@/types/context";

import { reducer } from "./reducer";

export type ContextActionType = "SET_AUTHENTICATED";

export const initialSystemUserValues: SystemUserType = {
  fullName: "",
  id: "",
  status: "",
  username: "",
};

export interface AppState {
  isAuthenticated: boolean;
  systemUser: SystemUserType;
}

interface IAppContext {
  state: AppState;
  dispatch: Dispatch<ContextAction<ContextActionType, AppState>>;
}

const initialState: AppState = {
  isAuthenticated: false,
  systemUser: initialSystemUserValues,
};

export const AppContext = createContext<IAppContext>({
  state: initialState,
  dispatch: () => {},
});

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext<IAppContext>(AppContext);
