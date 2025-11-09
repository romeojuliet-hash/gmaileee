import React from 'react';
import {
  Inbox,
  Star,
  Clock,
  Send,
  FileText,
  Tag,
  Trash2,
  ChevronDown,
  Plus,
  Users,
  AlertCircle,
  Edit3
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onCompose: () => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCompose, selectedCategory, onCategoryChange }) => {
  const menuItems = [
    { icon: Inbox, label: 'Inbox', count: 3, id: 'inbox' },
    { icon: Star, label: 'Starred', id: 'starred' },
    { icon: Clock, label: 'Snoozed', id: 'snoozed' },
    { icon: Send, label: 'Sent', id: 'sent' },
    { icon: FileText, label: 'Drafts', count: 2, id: 'drafts' },
    { icon: Tag, label: 'Categories', id: 'categories' },
    { icon: AlertCircle, label: 'Spam', count: 12, id: 'spam' },
    { icon: Trash2, label: 'Trash', id: 'trash' }
  ];

  const labels = [
    { name: 'Work', color: 'bg-red-500' },
    { name: 'Personal', color: 'bg-blue-500' },
    { name: 'Important', color: 'bg-yellow-500' }
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => onCategoryChange('close')}
      />

      <aside
        className={`fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-30 transition-transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 pt-2">
          <button
            onClick={onCompose}
            className="w-full flex items-center gap-4 px-6 py-4 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl shadow-md hover:shadow-lg transition-all font-medium"
          >
            <Edit3 className="w-5 h-5" />
            Compose
          </button>
        </div>

        <nav className="px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onCategoryChange(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-2 rounded-r-full transition-colors ${
                  isSelected
                    ? 'bg-red-100 text-red-600 font-medium'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left text-sm">{item.label}</span>
                {item.count && (
                  <span className="text-xs font-medium">{item.count}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-2 mt-6">
          <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-r-full transition-colors">
            <span className="flex-1 text-left font-medium">Labels</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          <div className="mt-2 space-y-1">
            {labels.map((label) => (
              <button
                key={label.name}
                className="w-full flex items-center gap-4 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-r-full transition-colors"
              >
                <div className={`w-3 h-3 rounded-full ${label.color}`} />
                <span className="flex-1 text-left">{label.name}</span>
              </button>
            ))}
            <button className="w-full flex items-center gap-4 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-r-full transition-colors">
              <Plus className="w-4 h-4" />
              <span className="flex-1 text-left">Create new label</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-0 right-0 px-4">
          <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
            <Users className="w-4 h-4" />
            <span>Meet</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
