import { Column } from "@/components/common/ui/TableCustom/DataTable";

import UserInfoAction, { UserType } from "../components/UserInfoAction";

export const userTableColumns: Column[] = [
  { title: "Username", value: "username" },
  {
    title: "Email",
    value: "email",
  },
  { title: "Total Characters", value: "totalCharacters" },
  { title: "Total Orders", value: "totalOrders" },
  {
    title: "Action",
    value: "",
    render: (_, row: UserType) => <UserInfoAction userInfo={row} />,
  },
];
