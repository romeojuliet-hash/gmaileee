import React, { useState, useMemo, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EmailList from './components/EmailList';
import EmailView from './components/EmailView';
import ComposeModal from './components/ComposeModal';
import Auth from './components/Auth';
import Toast from './components/Toast';
import { mockEmails } from './data/mockEmails';
import { Email } from './types/email';
import { supabase } from './lib/supabaseClient';

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [selectedCategory, setSelectedCategory] = useState('inbox');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleEmailSelect = (emailId: string) => {
    setSelectedEmailId(emailId);
    setEmails((prevEmails) =>
      prevEmails.map((email) =>
        email.id === emailId ? { ...email, isRead: true } : email
      )
    );
  };

  const handleStarToggle = (emailId: string) => {
    setEmails((prevEmails) =>
      prevEmails.map((email) =>
        email.id === emailId ? { ...email, isStarred: !email.isStarred } : email
      )
    );
  };

  const handleCategoryChange = (category: string) => {
    if (category === 'close') {
      setIsSidebarOpen(false);
    } else {
      setSelectedCategory(category);
      setSelectedEmailId(null);
      setIsSidebarOpen(false);
    }
  };

  const handleSendEmail = (data: { to: string; subject: string; body: string }) => {
    const newEmail: Email = {
      id: crypto.randomUUID(),
      sender: 'You',
      senderEmail: session?.user?.email || 'user@gmail.com',
      recipient: data.to,
      subject: data.subject,
      preview: data.body.substring(0, 50) + '...',
      body: data.body,
      timestamp: 'Just now',
      isRead: true,
      isStarred: false,
      category: 'primary',
      isSent: true,
      avatar: session?.user?.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${session?.user?.email?.[0] || 'U'}`
    };
    setEmails(prevEmails => [newEmail, ...prevEmails]);
  };

  const emailsForCategory = useMemo(() => {
    switch (selectedCategory) {
      case 'sent':
        return emails.filter(e => e.isSent);
      case 'starred':
        return emails.filter(e => e.isStarred);
      case 'drafts':
        return []; // Placeholder for drafts
      case 'spam':
        return []; // Placeholder for spam
      case 'trash':
        return []; // Placeholder for trash
      case 'inbox':
      default:
        return emails.filter(e => !e.isSent);
    }
  }, [emails, selectedCategory]);

  const searchedEmails = emailsForCategory.filter(email =>
    (email.sender.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (email.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (email.preview.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const selectedEmail = emails.find((email) => email.id === selectedEmailId) || null;

  if (!session) {
    return (
      <>
        <Auth />
        <Toast />
      </>
    );
  }

  return (
    <>
      <div className="h-screen flex flex-col bg-gray-50">
        <Header
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <div className="flex-1 flex overflow-hidden">
          <Sidebar
            isOpen={isSidebarOpen}
            onCompose={() => setIsComposeOpen(true)}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <div className="flex-1 flex overflow-hidden">
            <div className={`${selectedEmailId ? 'hidden lg:block' : 'block'} ${selectedEmailId ? 'lg:w-1/2' : 'w-full'}`}>
              <EmailList
                emails={searchedEmails}
                selectedEmailId={selectedEmailId}
                onEmailSelect={handleEmailSelect}
                onStarToggle={handleStarToggle}
                selectedCategory={selectedCategory}
              />
            </div>
            
            <div className={`${selectedEmailId ? 'block' : 'hidden lg:block'} ${selectedEmailId ? 'w-full lg:w-1/2' : 'lg:flex-1'} border-l border-gray-200`}>
              <EmailView
                email={selectedEmail}
                onClose={() => setSelectedEmailId(null)}
                onStarToggle={handleStarToggle}
              />
            </div>
          </div>
        </div>

        <ComposeModal isOpen={isComposeOpen} onClose={() => setIsComposeOpen(false)} onSend={handleSendEmail} />
      </div>
      <Toast />
    </>
  );
}

export default App;
