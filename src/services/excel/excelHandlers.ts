import { ApiResponse } from "@/types/api";

import { excelService } from "./excelService";

export const getExcelExport = async (
  params: string,
): Promise<ApiResponse<null>> => {
  const response = await excelService.getExcelExport(params);

  return response.data;
};
