import { ApiResponse } from "@/types/api";
import { ResponseItemType } from "@/types/items/items.type";

import { excelService } from "./excelService";

export const getExcelExport = async (
  params: string,
): Promise<ApiResponse<ResponseItemType>> => {
  const response = await excelService.getExcelExport(params);

  return response.data;
};
