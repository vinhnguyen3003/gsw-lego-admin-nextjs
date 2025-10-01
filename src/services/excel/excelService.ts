import { AxiosResponse } from "axios";

import axiosClient from "..";

export const excelService = {
  getExcelExport: (type?: string): Promise<AxiosResponse> =>
    axiosClient.get("/orders/export", { params: { type } }),
};
