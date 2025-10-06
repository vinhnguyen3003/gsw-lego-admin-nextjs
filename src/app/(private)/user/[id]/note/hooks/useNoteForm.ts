import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { updateUserInfo } from "@/services/user/userHandlers";

import { useUserData } from "../../profile/hooks/useUserData";

interface NoteFormPayload {
  note: string;
}

export const useNoteForm = () => {
  const { userDetailData, isLoading: isLoadingFetch } = useUserData();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<NoteFormPayload>({
    mode: "onChange",
    defaultValues: {
      note: "",
    },
  });

  useEffect(() => {
    if (isLoadingFetch) return;
    if (!userDetailData.user.id) return;

    const user = userDetailData.user;

    const { setValue } = form;

    setValue("note", user.metadata?.note ?? "");

    setIsLoading(false);
  }, [userDetailData, form, isLoadingFetch]);

  const onSubmit = async (data: NoteFormPayload) => {
    try {
      setIsSubmitting(true);

      const response = await updateUserInfo(userDetailData.user.id, {
        metadata: {
          ...userDetailData.user.metadata,
          note: data.note,
        },
      });

      if (!response.success) {
        toast.error(response.message || "Failed to update user!");
        return;
      }

      toast.success("Information updated successfully!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { form, onSubmit, isLoading, isSubmitting };
};
