import React from 'react';
import {
  ArrowLeft,
  Archive,
  AlertCircle,
  Trash2,
  Mail,
  Clock,
  MoreVertical,
  Reply,
  Forward,
  Star,
  Download,
  Printer
} from 'lucide-react';
import { Email } from '../types/email';

interface EmailViewProps {
  email: Email | null;
  onClose: () => void;
  onStarToggle: (emailId: string) => void;
}

const EmailView: React.FC<EmailViewProps> = ({ email, onClose, onStarToggle }) => {
  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center text-gray-500">
          <Mail className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>Select an email to read</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white flex flex-col">
      <div className="border-b border-gray-200 px-4 py-2 flex items-center gap-2">
        <button
          onClick={onClose}
          className="lg:hidden p-2 hover:bg-gray-100 rounded transition-colors"
          aria-label="Back to list"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Archive">
          <Archive className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Report spam">
          <AlertCircle className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Delete">
          <Trash2 className="w-5 h-5 text-gray-700" />
        </button>
        <div className="h-6 w-px bg-gray-300 mx-2" />
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Mark as unread">
          <Mail className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Snooze">
          <Clock className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex-1" />
        <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="More">
          <MoreVertical className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-normal mb-4">{email.subject}</h1>
            
            <div className="flex items-start gap-4">
              <img
                src={email.avatar}
                alt={email.sender}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium">{email.isSent ? 'You' : email.sender}</span>
                  {!email.isSent && <span className="text-sm text-gray-500">&lt;{email.senderEmail}&gt;</span>}
                </div>
                <div className="text-sm text-gray-500">{email.isSent ? `to ${email.recipient}` : 'to me'}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{email.timestamp}</span>
                <button
                  onClick={() => onStarToggle(email.id)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  aria-label="Star email"
                >
                  <Star
                    className={`w-5 h-5 ${
                      email.isStarred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                    }`}
                  />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors" aria-label="Reply">
                  <Reply className="w-5 h-5 text-gray-700" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors" aria-label="More">
                  <MoreVertical className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{email.body}</p>
          </div>

          {email.hasAttachment && (
            <div className="mt-6 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">document.pdf</div>
                    <div className="text-xs text-gray-500">1.2 MB</div>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  Download
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-3">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors flex items-center gap-2">
              <Reply className="w-4 h-4" />
              Reply
            </button>
            <button className="px-6 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-full transition-colors flex items-center gap-2">
              <Forward className="w-4 h-4" />
              Forward
            </button>
            <button className="px-6 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-full transition-colors flex items-center gap-2">
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailView;
