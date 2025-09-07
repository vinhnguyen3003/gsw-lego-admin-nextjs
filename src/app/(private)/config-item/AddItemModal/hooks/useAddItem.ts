import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { createItem } from "@/services/items/itemsHandlers";
import { UpdateItemPayload } from "@/types/items/items.payload";

import { addItemSchema } from "../validationSchema";

interface AddItemForm {
  name: string;
  category: string;
  tag: string;
}

const defaultValues: AddItemForm = {
  name: "",
  category: "",
  tag: "",
};

export const useAddItem = () => {
  const form = useForm<AddItemForm>({
    resolver: zodResolver(addItemSchema),
    mode: "onChange",
    defaultValues,
  });

  const { getValues } = form;
  const { name, category, tag } = getValues();

  const itemPayload: UpdateItemPayload = {
    name,
    categoryId: category,
    tagIds: [tag],
    // image:
  };

  const onSubmit = async () => {
    try {
      const response = await createItem(itemPayload);

      if (!response.success) {
        toast.error("Failed to create item");
        return;
      }
      toast.success("Item created successfully");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return { form, onSubmit };
};
