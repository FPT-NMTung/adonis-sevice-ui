export interface CsInputTextProperties {
  label?: string;
  description?: string;
  placeholder?: string;
  className?: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  type?: string;
}

export interface CsInputTextState {
  name?: string;
  value?: string;
  error?: string;
}

export interface CsInputTextHandler {
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export type CsInputTextProps = CsInputTextProperties & CsInputTextState & CsInputTextHandler;
