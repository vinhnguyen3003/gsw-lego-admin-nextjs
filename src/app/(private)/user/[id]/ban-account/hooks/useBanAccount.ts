import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { banAccountFormSchema } from "../validationSchema";

export interface BanAccountFormDTO {
  username: string;
  email: string;
  isBanAccount: boolean;
}

const defaultValues: BanAccountFormDTO = {
  username: "",
  email: "",
  isBanAccount: false,
};

export const useBanAccount = () => {
  const form = useForm<BanAccountFormDTO>({
    resolver: zodResolver(banAccountFormSchema),
    mode: "onChange",
    defaultValues,
  });

  const onSubmit = (data: BanAccountFormDTO) => {
    console.log(data);
  };

  return { form, onSubmit };
};
