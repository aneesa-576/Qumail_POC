import EmailList from '../EmailList';

export default function EmailListExample() {
  // todo: remove mock functionality
  const mockEmails = [
    {
      id: '1',
      from: 'security@company.com',
      subject: 'Quarterly Security Review',
      preview: 'Please review the attached security audit report for Q4...',
      timestamp: '10:30 AM',
      securityLevel: 1,
      isRead: false,
      attachments: 2,
    },
    {
      id: '2', 
      from: 'team@project.com',
      subject: 'Project Update - Encryption Implementation',
      preview: 'The new quantum encryption module has been completed and is ready...',
      timestamp: '9:15 AM',
      securityLevel: 2,
      isRead: true,
      attachments: 1,
    },
    {
      id: '3',
      from: 'admin@bank.com',
      subject: 'Account Security Alert',
      preview: 'We detected unusual activity on your account. Please verify...',
      timestamp: 'Yesterday',
      securityLevel: 3,
      isRead: false,
    },
    {
      id: '4',
      from: 'newsletter@tech.com',
      subject: 'Weekly Tech Digest',
      preview: 'Latest developments in quantum computing and cybersecurity...',
      timestamp: '2 days ago',
      securityLevel: 4,
      isRead: true,
    },
  ];

  const handleSelectEmail = (emailId: string) => {
    console.log('Selected email:', emailId);
  };

  return (
    <div className="w-full max-w-2xl">
      <EmailList 
        emails={mockEmails} 
        selectedEmailId="1"
        onSelectEmail={handleSelectEmail}
      />
    </div>
  );
}