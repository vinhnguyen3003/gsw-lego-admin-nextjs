import { ContextAction } from "@/types/context";

import { defaultCharacterPartDetail } from "../../constants";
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
    case "SET_UPLOAD_EDIT":
      return {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          displayEdit: action.payload.uploadCharacterFile.displayEdit,
          thumbnailEdit: action.payload.uploadCharacterFile.thumbnailEdit,
        },
      };
    case "SET_SELECTED_CHARACTER_PARTS":
      return {
        ...state,
        selectedCharacterParts: action.payload.selectedCharacterParts,
      };
    case "RESET_DATA":
      return {
        uploadCharacterFile: initialUploadCharacterFile,
        selectedCharacterParts: defaultCharacterPartDetail,
      };

    default:
      return state;
  }
};
