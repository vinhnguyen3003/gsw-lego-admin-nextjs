"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { DEFAULT_PAGE_SIZE } from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { handleAxiosError } from "@/helpers/axios";
import { handleExcelFile } from "@/helpers/excel";
import { getExcelExport } from "@/services/excel/excelHandlers";
import { SORT_DIRECTIONS } from "@/types/common";

export const ExportFilebutton = () => {
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();

  const handleExcelExport = async () => {
    setLoading(true);
    try {
      const offsetParam = searchParams.get(QUERY_PARAMS.OFFSET);
      const rowsParam = searchParams.get(QUERY_PARAMS.ROWS);

      const offset = offsetParam
        ? (Number(offsetParam) - 1) * (Number(rowsParam) || DEFAULT_PAGE_SIZE)
        : undefined;

      const response = await getExcelExport({
        type: "excel",
        limit: rowsParam ? Number(rowsParam) : undefined,
        offset,
        sort: SORT_DIRECTIONS.DESC,
      });

      handleExcelFile(response.data, "order-history.xlsx");

      toast.success("Export file success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <FlexLayout direction="row" className="w-full justify-start">
      <ButtonCustom
        className="w-fit"
        loading={loading}
        onClick={handleExcelExport}
      >
        Export file
      </ButtonCustom>
    </FlexLayout>
  );
};
