import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { QUERY_PARAMS } from "@/constants/query";

export const FilterSearchButton = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isShowSearchInput, setIsShowSearchInput] = useState(false);

  const handleToggleSearchInput = () => {
    if (isShowSearchInput === false) {
      setIsShowSearchInput(true);
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete(QUERY_PARAMS.KEYWORD);
    router.replace(`${window.location.pathname}?${params.toString()}`);
    setIsShowSearchInput(false);
  };

  if (isShowSearchInput)
    return (
      <div className="flex items-center gap-2">
        <InputSearchWithParams
          queryParamToClear={[
            "financialStatus",
            "delivery",
            "fulfillment",
            "order",
          ]}
        />
        <ButtonCustom
          className="w-fit"
          variant="outline"
          onClick={handleToggleSearchInput}
        >
          <X className="h-4 w-4" />
        </ButtonCustom>
      </div>
    );

  return (
    <ButtonCustom
      className="bg-neutral-white h-12 w-[54px] border-neutral-200 shadow-xs"
      variant="outline"
      onClick={handleToggleSearchInput}
    >
      <Search />
    </ButtonCustom>
  );
};
