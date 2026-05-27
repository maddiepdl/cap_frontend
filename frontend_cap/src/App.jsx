import { useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import './App.css';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

function App() {
  useEffect(() => {
    createChat({
      webhookUrl: 'https://automations.pathway4.click/webhook/9ea2760f-9cc9-443d-91c0-676e65236b87/chat',
      mode: 'window',
      showWelcomeScreen: false,
      initialMessages: ['Hi there! 👋', 'How can I help you today?'],
      i18n: {
        en: {
          title: 'Assistant',
          subtitle: '',
          inputPlaceholder: 'Type your message...',
          getStarted: 'New Conversation',
          footer: '',
        },
      },
    });
  }, []);

  return <Dashboard />;
}

export default App;
