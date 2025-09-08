import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAliUpload } from "@/components/common/upload-images/helpers/ali-oss";
import { handleAxiosError } from "@/helpers/axios";
import { createItem } from "@/services/items/itemsHandlers";
import { UpdateItemPayload } from "@/types/items/items.payload";

import { addItemSchema } from "../validationSchema";

interface AddItemForm {
  name: string;
  categoryId: string;
  tagIds: string[];
  image: {
    thumbnail: string;
    display: string;
  };
  i18n: {
    en: string;
    vi: string;
  };
}

const defaultValues: AddItemForm = {
  name: "",
  categoryId: "",
  tagIds: [],
  image: {
    thumbnail: "",
    display: "",
  },
  i18n: {
    en: "",
    vi: "",
  },
};

export const useAddItem = () => {
  const pendingFileRef = useRef<File>(null);

  const form = useForm<AddItemForm>({
    resolver: zodResolver(addItemSchema),
    mode: "onChange",
    defaultValues,
  });

  const { getValues } = form;
  const { name, categoryId, tagIds, i18n } = getValues();

  const onSubmit = async () => {
    let imageUrls = { thumbnail: "", display: "" };

    if (!pendingFileRef.current) {
      toast.error("Please select an image");
      return;
    }

    const uploaded = await handleAliUpload(
      [pendingFileRef.current],
      "items",
      "item",
    );
    console.log(uploaded);
    if (uploaded && uploaded.length > 0) {
      imageUrls = { thumbnail: uploaded[0], display: uploaded[0] };
    }

    const itemPayload: UpdateItemPayload = {
      name,
      categoryId,
      tagIds,
      image: imageUrls,
      i18n,
    };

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

  const setPendingFile = (file: File | null) => {
    pendingFileRef.current = file;
  };

  return { form, onSubmit, setPendingFile };
};
