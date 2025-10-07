'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { colors } from '@/lib/colors';

interface SuccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  buttonText?: string;
  icon?: React.ReactNode;
}

export function SuccessModal({
  open,
  onOpenChange,
  title,
  description,
  buttonText = 'Done',
  icon
}: SuccessModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <div className="flex flex-col items-center text-center space-y-4">
          {icon}
          <AlertDialogTitle className="text-gray-900">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-600">
            {description}
          </AlertDialogDescription>
        </div>
        <AlertDialogFooter className="flex justify-center mt-6">
          <AlertDialogAction
            onClick={() => onOpenChange(false)}
            className="w-full text-white"
            style={{ backgroundColor: colors.primary.blue }}
          >
            {buttonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}