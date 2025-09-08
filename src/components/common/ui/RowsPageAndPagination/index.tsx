import { SelectRowsPageWithParams } from "../../form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { FlexLayout } from "../FlexLayout";
import { PobBrickPagination } from "../PaginationCustom/PodBrickPagination";

interface Props {
  total: number;
}

export const RowsPageAndPagination = (props: Props) => {
  const { total } = props;
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-10 lg:grid lg:grid-cols-3">
      <SelectRowsPageWithParams />
      <FlexLayout justifyContent="center" alignItems="center">
        <PobBrickPagination total={total} />
      </FlexLayout>
      <div />
    </div>
  );
};
