import React, { useState } from 'react';
import { Star, Paperclip, ChevronLeft, ChevronRight, RefreshCw, MoreVertical } from 'lucide-react';
import { Email } from '../types/email';

interface EmailListProps {
  emails: Email[];
  selectedEmailId: string | null;
  onEmailSelect: (emailId: string) => void;
  onStarToggle: (emailId: string) => void;
  selectedCategory: string;
}

const EmailList: React.FC<EmailListProps> = ({ emails, selectedEmailId, onEmailSelect, onStarToggle, selectedCategory }) => {
  const [activeTab, setActiveTab] = useState<'primary' | 'social' | 'promotions'>('primary');

  const tabs = [
    { id: 'primary', label: 'Primary', icon: '📥' },
    { id: 'social', label: 'Social', icon: '👥' },
    { id: 'promotions', label: 'Promotions', icon: '🏷️' }
  ];

  const emailsToDisplay = selectedCategory === 'inbox'
    ? emails.filter((email) => email.category === activeTab)
    : emails;

  const getDisplayName = (email: Email) => {
    if (email.isSent) {
      return `To: ${email.recipient}`;
    }
    return email.sender;
  };

  return (
    <div className="flex-1 bg-white flex flex-col">
      {selectedCategory === 'inbox' && (
        <div className="border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Refresh">
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="More">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>1-{emailsToDisplay.length} of {emails.length}</span>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Previous">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Next">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'text-red-600 border-red-600'
                    : 'text-gray-600 border-transparent hover:bg-gray-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {emailsToDisplay.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-500">
            <p>No messages in {selectedCategory}.</p>
          </div>
        ) : (
          emailsToDisplay.map((email) => (
            <div
              key={email.id}
              onClick={() => onEmailSelect(email.id)}
              className={`flex items-start gap-4 px-4 py-3 border-b border-gray-100 hover:shadow-md cursor-pointer transition-all ${
                selectedEmailId === email.id ? 'bg-blue-50' : email.isRead ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onStarToggle(email.id);
                }}
                className="mt-1 p-1 hover:bg-gray-200 rounded transition-colors"
                aria-label="Star email"
              >
                <Star
                  className={`w-5 h-5 ${
                    email.isStarred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                  }`}
                />
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <img
                    src={email.avatar}
                    alt={email.sender}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className={`font-medium text-sm ${email.isRead ? 'text-gray-700' : 'text-gray-900'}`}>
                    {getDisplayName(email)}
                  </span>
                  {email.hasAttachment && (
                    <Paperclip className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className={`text-sm ${email.isRead ? 'font-normal' : 'font-semibold'}`}>
                  {email.subject}
                </div>
                <div className="text-sm text-gray-600 truncate mt-1">
                  {email.preview}
                </div>
              </div>

              <div className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                {email.timestamp}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EmailList;
