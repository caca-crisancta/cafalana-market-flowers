import React from 'react';
import { AlertTriangleIcon } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  tone?: 'primary' | 'danger' | 'success';
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
  confirmDisabled?: boolean;
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Konfirmasi', tone = 'primary', onConfirm, onCancel, children, confirmDisabled }: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      size="sm"
      footer={
      <>
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button variant={tone} onClick={onConfirm} disabled={confirmDisabled}>
            {confirmLabel}
          </Button>
        </>
      }>
      
      <div className="flex gap-3">
        <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tone === 'danger' ? 'bg-danger-bg text-danger' : 'bg-warn-bg text-warn'}`}>
          <AlertTriangleIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="text-sm leading-relaxed text-muted">{message}</div>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </Modal>);

}