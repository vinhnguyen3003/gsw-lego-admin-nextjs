import { Dispatch, SetStateAction } from "react";

import { OptionType } from "@/types/select";

import { SelectRowsPageWithParams } from "../../form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { FlexLayout } from "../FlexLayout";
import { PobBrickPagination } from "../PaginationCustom/PodBrickPagination";

interface Props {
  selectRows: string;
  setSelectRows: Dispatch<SetStateAction<string>>;
  currentPage: string;
}

const optionList: OptionType[] = [
  { value: "10", label: "10" },
  { value: "20", label: "20" },
  { value: "50", label: "50" },
  { value: "100", label: "100" },
];

export const RowsPageAndPagination = (props: Props) => {
  const { currentPage, selectRows, setSelectRows } = props;
  return (
    <div className="grid grid-cols-3 px-6 py-10">
      <SelectRowsPageWithParams
        classNameWrapper="max-w-[162px]"
        value={selectRows}
        onChange={setSelectRows}
        options={optionList}
      />
      <FlexLayout justifyContent="center" alignItems="center">
        <PobBrickPagination
          currentPage={Number(currentPage)}
          limit={10}
          total={700}
        />
      </FlexLayout>
      <div />
    </div>
  );
};
