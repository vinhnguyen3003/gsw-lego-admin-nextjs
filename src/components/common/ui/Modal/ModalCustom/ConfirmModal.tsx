import { ReactNode } from "react";

import { CancelButton } from "@/components/common/form/button/CancelButton";
import { SubmitButton } from "@/components/common/form/button/SubmitButton";

import { ModalCustom, ModalCustomProps } from ".";

interface Props extends ModalCustomProps {
  titleModal: string;
  renderFooter?: ReactNode;
  descriptionModal: string;
  titleConfirm: string;
  titleCancel?: string;
  onClickCancel?: () => void;
  onClickConfirm?: () => void;
  classNameCancelWrapper?: string;
  classNameSubmitWrapper?: string;
  classNameTextCancelWrapper?: string;
  classNameTextSubmitWrapper?: string;
}

export const ConfirmModal = (props: Props) => {
  const {
    titleModal,
    descriptionModal,
    renderFooter,
    titleConfirm,
    titleCancel = "Cancel",
    classNameCancelWrapper,
    classNameSubmitWrapper,
    classNameTextCancelWrapper,
    classNameTextSubmitWrapper,
    onClickConfirm,
    onClickCancel,
    ...rest
  } = props;

  const footerConfirm = () => {
    if (renderFooter) return renderFooter;

    return (
      <div className="grid grid-cols-2 gap-4">
        <CancelButton
          title={titleCancel}
          onClick={onClickCancel}
          classNameWrapper={classNameCancelWrapper}
          classNameText={classNameTextCancelWrapper}
        />
        <SubmitButton
          onClick={onClickConfirm}
          title={titleConfirm}
          classNameWrapper={classNameSubmitWrapper}
          classNameText={classNameTextSubmitWrapper}
        />
      </div>
    );
  };

  return (
    <ModalCustom
      titleModal={titleModal}
      renderFooter={footerConfirm()}
      descriptionModal={descriptionModal}
      {...rest}
    />
  );
};
