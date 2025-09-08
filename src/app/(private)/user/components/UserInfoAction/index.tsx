import Link from "next/link";
import React from "react";

import { USER_STATUS } from "@/types/user/user.type";

export interface UserType {
  id: string;
  status: USER_STATUS;
}
interface UserInfoActionProps {
  userInfo: UserType;
}

const UserInfoAction = (props: UserInfoActionProps) => {
  const { userInfo } = props;
  const { id, status } = userInfo;

  return (
    <div className="flex items-center justify-center gap-2 text-base font-semibold">
      <Link className="underline" href={`/user/${id}/profile`}>
        View Profile
      </Link>
      <span>|</span>
      <Link
        className={
          status === USER_STATUS.SUSPENDED
            ? "text-success-700 font-semibold"
            : "text-danger-500 font-semibold"
        }
        href={`/user/${id}/ban-account`}
      >
        {status === USER_STATUS.SUSPENDED ? "UnBan Account" : "Ban Account"}
      </Link>
    </div>
  );
};

export default UserInfoAction;
