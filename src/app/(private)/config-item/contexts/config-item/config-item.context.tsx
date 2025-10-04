"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from "react";

import { ContextAction } from "@/types/context";
import { ResponseItemType } from "@/types/items/items.type";

import { defaultCharacterPartDetail } from "../../constants";
import { reducer } from "./reducer";

export type ContextActionType =
  | "SET_UPLOAD_THUMBNAIL"
  | "SET_UPLOAD_DISPLAY"
  | "SET_UPLOAD_EDIT"
  | "SET_SELECTED_CHARACTER_PARTS"
  | "RESET_DATA";

export const initialUploadCharacterFile: UploadCharacterFileType = {
  displayFile: [],
  thumbnailFile: [],
  displayEdit: [],
  thumbnailEdit: [],
};

export interface UploadCharacterFileType {
  thumbnailFile: File[];
  displayFile: File[];
  displayEdit: string[];
  thumbnailEdit: string[];
}

export interface ConfigItemState {
  uploadCharacterFile: UploadCharacterFileType;
  selectedCharacterParts: ResponseItemType;
}

interface IConfigItemContext {
  state: ConfigItemState;
  dispatch: Dispatch<ContextAction<ContextActionType, ConfigItemState>>;
}

const initialState: ConfigItemState = {
  uploadCharacterFile: initialUploadCharacterFile,
  selectedCharacterParts: defaultCharacterPartDetail,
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
