import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type AlertAction, type AlertButtonLayout, type AlertMode, type AlertTextFieldSpec } from './alertTokens';
export interface AlertProps {
    title?: string;
    message?: string;
    showMessage?: boolean;
    showTextField?: boolean;
    secondField?: boolean;
    fields?: AlertTextFieldSpec[];
    onFieldChange?: (fieldId: string, nextValue: string) => void;
    buttonLayout?: AlertButtonLayout;
    actions?: AlertAction[];
    onAction?: (action: AlertAction, fieldValues: Record<string, string>) => void;
    mode?: AlertMode;
    width?: number;
    cornerRadius?: number;
    glass?: Partial<FigmaGlassTokens>;
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Alert: React.FC<AlertProps>;
export interface AlertModalProps extends AlertProps {
    open: boolean;
    onClose: () => void;
    closeOnAction?: boolean;
}
export declare const AlertModal: React.FC<AlertModalProps>;
