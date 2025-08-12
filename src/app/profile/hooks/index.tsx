import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useFormBasicInfoSchema } from "../validationSchema";

export interface IBasicInfo {
  lastName: string;
  firstName: string;
  username: string;
  email: string;
  location: string;
}

export const useBasicInfo = () => {
  const form = useForm<IBasicInfo>({
    resolver: zodResolver(useFormBasicInfoSchema),
    mode: "onChange",
  });
  const { control, handleSubmit, reset } = form;
  const onSubmit = (data: IBasicInfo) => {
    console.log(data);
  };

  return { form, onSubmit, control, handleSubmit, reset };
};
