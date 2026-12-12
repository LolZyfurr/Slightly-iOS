import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type NotificationIconPreset, type NotificationMode, type NotificationStackCount } from './notificationTokens';
export interface NotificationProps {
    title?: string;
    message?: string;
    time?: string;
    iconPreset?: NotificationIconPreset;
    customIcon?: React.ReactNode;
    showImage?: boolean;
    imageSrc?: string;
    imageAlt?: string;
    stack?: NotificationStackCount;
    mode?: NotificationMode;
    width?: number;
    cornerRadius?: number;
    dismissible?: boolean;
    glass?: Partial<FigmaGlassTokens>;
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    onClick?: () => void;
    onDismiss?: () => void;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Notification: React.FC<NotificationProps>;
