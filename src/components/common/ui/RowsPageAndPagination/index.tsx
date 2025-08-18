import { SelectRowsPageWithParams } from "../../form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { FlexLayout } from "../FlexLayout";
import { PobBrickPagination } from "../PaginationCustom/PodBrickPagination";

export const RowsPageAndPagination = () => {
  return (
    <div className="grid grid-cols-3 px-6 py-10">
      <SelectRowsPageWithParams />
      <FlexLayout justifyContent="center" alignItems="center">
        <PobBrickPagination total={700} />
      </FlexLayout>
      <div />
    </div>
  );
};
