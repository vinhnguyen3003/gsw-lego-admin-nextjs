"use client";

import { useDispatch } from "react-redux";
import { bindActionCreators } from "redux";

export const useBoundActions = () => {
  const dispatch = useDispatch();

  return bindActionCreators(
    {
      // Add your action creators here
    },
    dispatch,
  );
};
