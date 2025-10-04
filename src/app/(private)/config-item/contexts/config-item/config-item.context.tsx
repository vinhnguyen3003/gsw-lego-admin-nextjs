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

export type ContextActionType =
  | "SET_UPLOAD_THUMBNAIL"
  | "SET_UPLOAD_DISPLAY"
  | "RESET_UPLOAD";

export const initialUploadCharacterFile: UploadCharacterFileType = {
  displayFile: [],
  thumbnailFile: [],
};

export interface UploadCharacterFileType {
  thumbnailFile: File[];
  displayFile: File[];
}

export interface ConfigItemState {
  uploadCharacterFile: UploadCharacterFileType;
}

interface IConfigItemContext {
  state: ConfigItemState;
  dispatch: Dispatch<ContextAction<ContextActionType, ConfigItemState>>;
}

const initialState: ConfigItemState = {
  uploadCharacterFile: initialUploadCharacterFile,
};

export const ConfigItemContext = createContext<IConfigItemContext>({
  state: initialState,
  dispatch: () => {},
});

export const ConfigItemContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ConfigItemContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </ConfigItemContext.Provider>
  );
};

export const useConfigItemContext = () =>
  useContext<IConfigItemContext>(ConfigItemContext);
