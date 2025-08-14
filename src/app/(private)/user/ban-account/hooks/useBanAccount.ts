import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { BanAcccountFormSchema } from "../validationSchema";

export interface IBanAccountProps {
  username: string;
  email: string;
}

const defaultValues: IBanAccountProps = {
  username: "",
  email: "",
};

export const useBanAccount = () => {
  const form = useForm<IBanAccountProps>({
    resolver: zodResolver(BanAcccountFormSchema),
    mode: "onChange",
    defaultValues,
  });
  const onSubmit = (data: IBanAccountProps) => {
    console.log(data);
  };
  return { form, onSubmit };
};
