import { Fragment } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { AdminHeader } from "../AdminHeader";
import { OrderTable } from "./components/OrdersTable";
import SummaryStatsBar from "./components/SummaryStatsBar";

const OrdersManagementPage = () => {
  return (
    <Fragment>
      <AdminHeader titlePage="Orders Mangement" />

      <main>
        <FlexLayout direction="column" gap="gap-6" className="mt-4">
          <SummaryStatsBar />
          <FlexLayout direction="row" className="w-full justify-end">
            <ButtonCustom className="w-fit">Export file</ButtonCustom>
          </FlexLayout>
          <OrderTable />
        </FlexLayout>
      </main>
    </Fragment>
  );
};

export default OrdersManagementPage;
