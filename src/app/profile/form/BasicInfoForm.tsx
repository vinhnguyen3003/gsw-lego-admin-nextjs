"use client";
import React, { useState } from "react";

import { useBasicInfo } from "../hooks";
import FormLayout from "../layouts/FormLayout";
import BasicInfoFormDisabled from "./BasicInfoFormDisabled";
import BasicInfoFormEnabled from "./BasicInfoFormEnabled";

const BasicInfoForm = () => {
  const { form, reset } = useBasicInfo();
  const [isEditing, setIsEditing] = useState(false);

  const handleSetIsEditing = () => {
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSaving = () => {
    setIsEditing(false);
  };

  return (
    <FormLayout
      form={form}
      isEditing={isEditing}
      onCancel={handleCancel}
      onEdit={handleSetIsEditing}
      onSave={handleSaving}
    >
      {!isEditing ? (
        <BasicInfoFormDisabled form={form} />
      ) : (
        <BasicInfoFormEnabled form={form} />
      )}
    </FormLayout>
  );
};

export default BasicInfoForm;
