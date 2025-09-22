import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { SelectCustom, SelectCustomProps } from "..";

interface Props extends SelectCustomProps {
  classNameWrapper?: string;
}

export const SelectRowsPage = (props: Props) => {
  const { classNameWrapper, ...rest } = props;
  return (
    <FlexLayout
      gap="gap-4"
      alignItems="center"
      justifyContent="center"
      className={classNameWrapper}
    >
      <SelectCustom
        {...rest}
        classNameTrigger="border-[1px] border-solid border-primary"
      />

      <p className="text-sm font-medium text-neutral-700">Rows/page</p>
    </FlexLayout>
  );
};
