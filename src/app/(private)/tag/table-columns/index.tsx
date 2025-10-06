import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { TagType } from "@/types/tags/tag.type";

import ActionDelete from "../components/ActionDelete";
import { ActionEdit } from "../components/ActionEdit";

export const tagTableColumns = (fetchData: () => Promise<void>): Column[] => {
  return [
    // { title: "Vietnamese Name", value: "vnName" },
    {
      title: "English Name",
      value: "enName",
    },
    {
      title: "Edit Tag",
      value: "editTag",
      render: (_, row: TagType) => (
        <ActionEdit row={row} fetchData={fetchData} />
      ),
    },
    {
      title: "Delete Tag",
      value: "deleteTag",
      render: (_, row: TagType) => (
        <ActionDelete row={row} fetchData={fetchData} />
      ),
    },
  ];
};
