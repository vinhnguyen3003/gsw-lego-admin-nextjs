import { Search } from "lucide-react";

import { ButtonCustom } from "@/components/common/form/button";

export const FilterSearchButton = () => {
  return (
    <ButtonCustom
      className="bg-neutral-white h-12 w-[54px] border-neutral-200 shadow-xs"
      variant="outline"
    >
      <Search />
    </ButtonCustom>
  );
};
