import React, { useState } from 'react';
import { X, Minus, Maximize2, Trash2, Paperclip, Image, Link, Smile, Send } from 'lucide-react';

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (data: { to: string; subject: string; body: string }) => void;
}

const ComposeModal: React.FC<ComposeModalProps> = ({ isOpen, onClose, onSend }) => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isOpen) return null;

  const handleSend = () => {
    if (!to.trim() || !subject.trim()) {
      alert('Please provide a recipient and a subject.');
      return;
    }
    onSend({ to, subject, body });
    setTo('');
    setSubject('');
    setBody('');
    onClose();
  };

  const handleClose = () => {
    // Reset state on close
    setTo('');
    setSubject('');
    setBody('');
    onClose();
  };

  return (
    <div className="fixed bottom-0 right-4 md:right-8 w-full md:w-[500px] bg-white rounded-t-lg shadow-2xl z-50 flex flex-col max-h-[90vh]">
      <div className="bg-gray-800 text-white px-4 py-3 rounded-t-lg flex items-center justify-between">
        <span className="font-medium">New Message</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
            aria-label="Minimize"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-gray-700 rounded transition-colors" aria-label="Maximize">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button onClick={handleClose} className="p-1 hover:bg-gray-700 rounded transition-colors" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="border-b border-gray-200 p-3">
              <input
                type="email"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Recipients"
                className="w-full px-2 py-1 outline-none text-sm"
              />
            </div>

            <div className="border-b border-gray-200 p-3">
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                className="w-full px-2 py-1 outline-none text-sm"
              />
            </div>

            <div className="flex-1 p-3 overflow-y-auto">
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Compose your message..."
                className="w-full h-full min-h-[200px] px-2 py-1 outline-none resize-none text-sm"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 p-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleSend}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors text-sm font-medium flex items-center gap-2"
              >
                Send
                <Send className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Attach file">
                  <Paperclip className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Insert image">
                  <Image className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Insert link">
                  <Link className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Insert emoji">
                  <Smile className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded transition-colors" aria-label="Delete draft">
              <Trash2 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ComposeModal;
