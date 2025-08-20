import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  PART_CATEGORIES,
  PART_SELECTION,
} from "@/app/(private)/config-item/constants";

import { editItemSchema } from "../validationSchema";

export interface EditItemForm {
  name: string;
  part: PART_SELECTION;
  category: PART_CATEGORIES;
}

const defaultValues: EditItemForm = {
  name: "",
  part: PART_SELECTION.BODIES,
  category: PART_CATEGORIES.CASUAL,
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
