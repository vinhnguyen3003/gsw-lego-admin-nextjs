"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Button } from "../ui/Button";
import { cn } from "@/utils";

function InputCustom({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === "password";

  const handleToggle = () => setShowPassword((prev) => !prev);

  return (
    <div className={"relative w-full"}>
      <Input
        type={isPassword ? (showPassword ? "text" : "password") : type}
        className={cn(isPassword && "pr-10", className)}
        {...props}
      />
      {isPassword && (
        <Button
          size="icon"
          type="button"
          variant="ghost"
          tabIndex={-1}
          aria-label={showPassword ? "Hide Password" : "Show Password"}
          onClick={handleToggle}
          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 p-1 focus:outline-none"
        >
          {showPassword ? <Eye /> : <EyeOff />}
        </Button>
      )}
    </div>
  );
}

export { InputCustom };
