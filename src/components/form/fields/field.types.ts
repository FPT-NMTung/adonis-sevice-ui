import {
  CsInputTextHandler,
  CsInputTextProperties,
  CsInputTextState,
} from '@/components/input/cs.types.ts';

type ignoreAttr = 'name' | 'value' | 'error';

export interface FieldInputTextProperties extends Omit<CsInputTextProperties, ignoreAttr> {}
export interface FieldInputTextState extends CsInputTextState {}
export interface FieldInputTextHandler extends CsInputTextHandler {}
export interface FieldInputTextProps
  extends FieldInputTextProperties,
    FieldInputTextState,
    FieldInputTextHandler {}
