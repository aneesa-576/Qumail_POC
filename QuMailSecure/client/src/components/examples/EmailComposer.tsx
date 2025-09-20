import EmailComposer from '../EmailComposer';

export default function EmailComposerExample() {
  const handleSend = (email: {
    to: string;
    subject: string;
    body: string;
    securityLevel: number;
    attachments: any[];
  }) => {
    console.log('Sending email:', email);
  };

  return <EmailComposer onSend={handleSend} />;
}