'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { colors } from '@/lib/colors';

interface ConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmText: string;
  cancelText?: string;
  onConfirm: () => void;
  variant?: 'default' | 'destructive';
  icon?: React.ReactNode;
}

export function ConfirmationModal({
  open,
  onOpenChange,
  title,
  description,
  confirmText,
  cancelText = 'Close',
  onConfirm,
  variant = 'default',
  icon
}: ConfirmationModalProps) {
  const confirmColor = variant === 'destructive' 
    ? colors.semantic.destructive 
    : colors.primary.blue;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md mx-4">
        <div className="flex flex-col items-center text-center space-y-4">
          {icon}
          <AlertDialogTitle className="text-gray-900">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-600">
            {description}
          </AlertDialogDescription>
        </div>
        <AlertDialogFooter className="flex justify-center space-x-4 mt-6">
          <AlertDialogCancel className="border-gray-300 text-gray-700 hover:bg-gray-50 flex-1">
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="flex-1 text-white"
            style={{ backgroundColor: confirmColor }}
          >
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}