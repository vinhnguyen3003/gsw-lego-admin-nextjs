"use client";
import { Fragment } from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { AdminHeader } from "../AdminHeader";
import { ExportFilebutton } from "./components/ExportFileButton";
import { OrderTable } from "./components/OrdersTable";
import SummaryStatsBar from "./components/SummaryStatsBar";

const OrdersManagementPage = () => {
  return (
    <Fragment>
      <AdminHeader titlePage="Orders Mangement" />

      <main>
        <FlexLayout direction="column" gap="gap-6" className="mt-4">
          <SummaryStatsBar />
          <ExportFilebutton />
          <OrderTable />
        </FlexLayout>
      </main>
    </Fragment>
  );
};

export default OrdersManagementPage;
