import { ExportOrderParams } from "@/types/orders/orders.payload";

import { excelService } from "./excelService";

export const getExcelExport = async (params?: ExportOrderParams) => {
  const response = await excelService.getExcelExport(params);

  return response;
};
