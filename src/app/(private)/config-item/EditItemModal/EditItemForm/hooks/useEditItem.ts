import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { CATEGORY_VALUE, TAG_VALUE } from "@/constants/item";
import { CATEGORY_NAME, TAG_NAME } from "@/types/item";

import { editItemSchema } from "../validationSchema";

type CategoryValue = (typeof CATEGORY_VALUE)[keyof typeof CATEGORY_VALUE];
type TagValue = (typeof TAG_VALUE)[keyof typeof TAG_VALUE];

export interface EditItemForm {
  name: string;
  category: CategoryValue;
  tag: TagValue;
}

const defaultValues: EditItemForm = {
  name: "",
  category: CATEGORY_VALUE[CATEGORY_NAME.HEADS],
  tag: TAG_VALUE[TAG_NAME.CASUAL],
};

export const useEditItem = () => {
  const form = useForm<EditItemForm>({
    resolver: zodResolver(editItemSchema),
    mode: "onChange",
    defaultValues,
  });
  const onSubmit = (data: EditItemForm) => {
    console.log(data);
  };
  return { form, onSubmit };
};
