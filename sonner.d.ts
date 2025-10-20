declare module 'sonner' {
  import React from 'react';
  
  export interface ToasterProps {
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
    hotkey?: string[];
    richColors?: boolean;
    expand?: boolean;
    duration?: number;
    gap?: number;
    visibleToasts?: number;
    closeButton?: boolean;
    toastOptions?: any;
    className?: string;
    style?: React.CSSProperties;
    offset?: string | number;
    theme?: 'light' | 'dark' | 'system';
    dir?: 'ltr' | 'rtl' | 'auto';
    icons?: any;
    containerAriaLabel?: string;
    pauseWhenPageIsHidden?: boolean;
    cn?: (...classes: any[]) => string;
  }

  export interface ToastOptions {
    description?: string | React.ReactNode;
    duration?: number;
    important?: boolean;
    action?: {
      label: string;
      onClick: () => void;
    };
    cancel?: {
      label: string;
      onClick?: () => void;
    };
    id?: string | number;
    onDismiss?: (toast: any) => void;
    onAutoClose?: (toast: any) => void;
    dismissible?: boolean;
    className?: string;
    style?: React.CSSProperties;
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  }

  export const toast: {
    (message: string | React.ReactNode, options?: ToastOptions): string | number;
    success(message: string | React.ReactNode, options?: ToastOptions): string | number;
    error(message: string | React.ReactNode, options?: ToastOptions): string | number;
    info(message: string | React.ReactNode, options?: ToastOptions): string | number;
    warning(message: string | React.ReactNode, options?: ToastOptions): string | number;
    loading(message: string | React.ReactNode, options?: ToastOptions): string | number;
    promise<T>(
      promise: Promise<T> | (() => Promise<T>),
      options: {
        loading: string | React.ReactNode;
        success: ((data: T) => string | React.ReactNode) | string | React.ReactNode;
        error: ((error: any) => string | React.ReactNode) | string | React.ReactNode;
        description?: string | React.ReactNode;
      }
    ): Promise<T>;
    dismiss(id?: string | number): void;
    custom(jsx: React.ReactNode, options?: ToastOptions): string | number;
  };

  export const Toaster: React.FC<ToasterProps>;
}
