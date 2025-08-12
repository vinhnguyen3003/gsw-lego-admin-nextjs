"use client";
import React, { useState } from "react";

import { useBasicInfo } from "../hooks";
import BasicInfoFormDisabled from "./BasicInfoFormDisabled";
import BasicInfoFormEnabled from "./BasicInfoFormEnabled";

const BasicInfoForm = () => {
  const { form, onSubmit } = useBasicInfo();
  const [isEditing, setIsEditing] = useState(false);
  const handleSetIsEditing = () => {
    setIsEditing(!isEditing);
  };

  return !isEditing ? (
    <BasicInfoFormDisabled form={form} onEdit={handleSetIsEditing} />
  ) : (
    <BasicInfoFormEnabled
      form={form}
      onEdit={handleSetIsEditing}
      onSubmit={onSubmit}
    />
  );
};

export default BasicInfoForm;
