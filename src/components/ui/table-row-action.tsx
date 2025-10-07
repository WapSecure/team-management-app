'use client';

import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { colors } from '@/lib/colors';

interface TableRowActionProps {
  onEdit: () => void;
  onDelete: () => void;
  position: { top: number; left: number };
}

export function TableRowAction({ onEdit, onDelete, position }: TableRowActionProps) {
  return (
    <div 
      className="absolute bg-white border border-gray-200 rounded-lg shadow-lg z-50"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: '188px',
        height: '112px',
      }}
    >
      <div className="flex flex-col h-full p-2">
        <Button 
          variant="ghost" 
          onClick={onEdit}
          className="flex items-center justify-start text-gray-900 hover:bg-gray-50 h-1/2 rounded-none border-b border-gray-100"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Team
        </Button>
        <Button 
          variant="ghost" 
          onClick={onDelete}
          className="flex items-center justify-start hover:bg-red-50 h-1/2 rounded-none"
          style={{ color: colors.semantic.destructive }}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Team
        </Button>
      </div>
    </div>
  );
}