"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from "react";

import { ContextAction } from "@/types/context";

import { reducer } from "./reducer";

export type ContextActionType = "SET_AUTHENTICATED";

export interface AppState {
  isAuthenticated: boolean;
  username: string;
}

interface IAppContext {
  state: AppState;
  dispatch: Dispatch<ContextAction<ContextActionType, AppState>>;
}

const initialState: AppState = {
  isAuthenticated: false,
  username: "",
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
