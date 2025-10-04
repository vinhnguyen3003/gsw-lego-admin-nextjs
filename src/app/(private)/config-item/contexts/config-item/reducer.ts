import { ContextAction } from "@/types/context";

import {
  ConfigItemState,
  ContextActionType,
  initialUploadCharacterFile,
} from "./config-item.context";

export const reducer = (
  state: ConfigItemState,
  action: ContextAction<ContextActionType, ConfigItemState>,
): ConfigItemState => {
  switch (action.type) {
    case "SET_UPLOAD_DISPLAY":
      return {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          displayFile: action.payload.uploadCharacterFile.displayFile,
        },
      };

    case "SET_UPLOAD_THUMBNAIL":
      return {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          thumbnailFile: action.payload.uploadCharacterFile.thumbnailFile,
        },
      };
    case "RESET_UPLOAD":
      return {
        ...state,
        uploadCharacterFile: initialUploadCharacterFile,
      };

    default:
      return state;
  }
};
