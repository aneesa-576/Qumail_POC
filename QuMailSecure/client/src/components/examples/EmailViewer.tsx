import EmailViewer from '../EmailViewer';

export default function EmailViewerExample() {
  // todo: remove mock functionality
  const mockEmail = {
    id: '1',
    from: 'security@company.com',
    to: 'alex@example.com',
    subject: 'Quarterly Security Review - Confidential',
    body: `Dear Alex,

I hope this message finds you well. I am writing to inform you about our upcoming quarterly security review scheduled for next week.

The review will cover:
• Current encryption protocols and their effectiveness
• Quantum key distribution implementation status
• Post-quantum cryptography migration timeline
• Security incident analysis from Q4

Please find the detailed audit report attached. All materials are encrypted using our highest security level protocols to ensure confidentiality.

We will need to discuss the budget allocation for the quantum security upgrades and the timeline for full implementation across all communication channels.

Looking forward to your feedback and insights.

Best regards,
Sarah Mitchell
Chief Security Officer
Company Security Division

---
This message was encrypted using Quantum Secure (OTP) protocol
Security Level: Maximum | Encryption: AES-256 + Quantum OTP`,
    timestamp: '2024-01-15 10:30 AM',
    securityLevel: 1,
    attachments: [
      { name: 'Q4_Security_Audit.pdf', size: '2.3 MB' },
      { name: 'Quantum_Implementation_Plan.docx', size: '845 KB' },
    ],
  };

  const handleReply = (emailId: string) => {
    console.log('Reply to email:', emailId);
  };

  const handleForward = (emailId: string) => {
    console.log('Forward email:', emailId);
  };

  const handleDelete = (emailId: string) => {
    console.log('Delete email:', emailId);
  };

  return (
    <EmailViewer
      email={mockEmail}
      onReply={handleReply}
      onForward={handleForward}
      onDelete={handleDelete}
    />
  );
}