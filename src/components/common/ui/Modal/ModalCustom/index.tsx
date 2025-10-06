import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { XIcon } from "lucide-react";
import { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog";
import { cn } from "@/utils";

export interface ModalCustomProps {
  isOpen: boolean;
  onClose: () => void;
  titleModal?: string;
  descriptionModal?: string;
  renderBody?: ReactNode;
  renderFooter?: ReactNode;
  renderHeaderCustom?: ReactNode;
  classNameContent?: string;
  classNameHeader?: string;
  classNameTitle?: string;
  classNameDescription?: string;
  classNameFooter?: string;
}

export const ModalCustom = (props: ModalCustomProps) => {
  const {
    isOpen,
    descriptionModal,
    titleModal,
    renderBody,
    renderFooter,
    renderHeaderCustom,
    classNameContent,
    classNameDescription,
    classNameFooter,
    classNameHeader,
    classNameTitle,
    onClose,
  } = props;

  const renderHeader = () => {
    if (renderHeaderCustom) {
      return renderHeaderCustom;
    }

    return (
      <>
        {titleModal ? (
          <DialogTitle className={classNameTitle}>{titleModal}</DialogTitle>
        ) : (
          <VisuallyHidden>
            <DialogTitle>Untitled dialog</DialogTitle>
          </VisuallyHidden>
        )}

        {descriptionModal ? (
          <DialogDescription className={classNameDescription}>
            {descriptionModal}
          </DialogDescription>
        ) : (
          <VisuallyHidden>
            <DialogDescription>No description</DialogDescription>
          </VisuallyHidden>
        )}
      </>
    );
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        closeIcon={
          <>
            <XIcon size={24} className="cursor-pointer" />
            <span className="sr-only">Close</span>
          </>
        }
        className={cn("w-full border-0", classNameContent)}
      >
        <DialogHeader className={classNameHeader}>
          {renderHeader()}
        </DialogHeader>

        {renderBody}

        {renderFooter ? (
          <DialogFooter className={cn(classNameFooter, "w-full")}>
            {renderFooter}
          </DialogFooter>
        ) : (
          <VisuallyHidden>
            <DialogFooter>No dialog footer</DialogFooter>
          </VisuallyHidden>
        )}
      </DialogContent>
    </Dialog>
  );
};
