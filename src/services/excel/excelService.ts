import { AxiosResponse } from "axios";

import { ExportOrderParams } from "@/types/orders/orders.payload";

import axiosClient from "..";

export const excelService = {
  getExcelExport: (params?: ExportOrderParams): Promise<AxiosResponse> =>
    axiosClient.get("/orders/export", { params, responseType: "blob" }),
};
