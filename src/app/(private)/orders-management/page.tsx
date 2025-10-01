"use client";
import { Fragment, useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { handleAxiosError } from "@/helpers/axios";
import { getExcelExport } from "@/services/excel/excelHandlers";

import { AdminHeader } from "../AdminHeader";
import { OrderTable } from "./components/OrdersTable";
import SummaryStatsBar from "./components/SummaryStatsBar";

const OrdersManagementPage = () => {
  const [loading, setLoading] = useState(false);

  const handleExcelExport = async (type: string) => {
    setLoading(true);
    try {
      const response = await getExcelExport(type);

      if (!response.success) {
        toast.error(response.message || "Failed to export excel");
        return;
      }
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Fragment>
      <AdminHeader titlePage="Orders Mangement" />

      <main>
        <FlexLayout direction="column" gap="gap-6" className="mt-4">
          <SummaryStatsBar />
          <FlexLayout direction="row" className="w-full justify-end">
            <ButtonCustom
              className="w-fit"
              loading={loading}
              onClick={() => handleExcelExport("excel")}
            >
              Export file
            </ButtonCustom>
          </FlexLayout>
          <OrderTable />
        </FlexLayout>
      </main>
    </Fragment>
  );
};

export default OrdersManagementPage;
