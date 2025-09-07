import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { updateItemById } from "@/services/items/itemsHandlers";
import { UpdateItemPayload } from "@/types/items/items.payload";

import { editItemSchema } from "../validationSchema";
import { useItemIfo } from "./useItemInfo";

export interface EditItemForm {
  name: string;
  category: string;
  tag: string;
}

const defaultValues: EditItemForm = {
  name: "",
  category: "",
  tag: "",
};

export const useEditItem = (id: string) => {
  const { itemInfo } = useItemIfo(id);

  const form = useForm<EditItemForm>({
    resolver: zodResolver(editItemSchema),
    mode: "onChange",
    defaultValues,
  });

  useEffect(() => {
    if (itemInfo._id) {
      const { setValue } = form;

      setValue("name", itemInfo.metadata.i18n.en);
      setValue("category", itemInfo.categoryId);
      setValue("tag", itemInfo.tagIds[0] || "");
    }
  }, [form, itemInfo]);

  const onSubmit = async (data: EditItemForm) => {
    try {
      console.log(data);
      const payload: UpdateItemPayload = {
        name: data.name,
        categoryId: data.category,
        tagIds: [data.tag],
        image: itemInfo.image,
      };

      const response = await updateItemById(id, payload);

      if (!response.success) {
        toast.error(response.message || "Failed to update item");
        return;
      }

      toast.success("Item updated successfully");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };
  return { form, onSubmit };
};
