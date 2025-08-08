import { ReactNode } from "react";

const NonAuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      {children}
    </main>
  );
};

export default NonAuthLayout;
