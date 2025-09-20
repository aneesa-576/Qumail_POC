import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Shield, Key, Lock, Upload, X, Send } from 'lucide-react';
import { SecurityLevel, SecurityLevelNames } from '@shared/schema';

interface Attachment {
  id: string;
  name: string;
  size: string;
}

interface EmailComposerProps {
  onSend: (email: {
    to: string;
    subject: string;
    body: string;
    securityLevel: number;
    attachments: Attachment[];
  }) => void;
  isLoading?: boolean;
}

const getSecurityIcon = (level: number) => {
  switch (level) {
    case SecurityLevel.QUANTUM:
      return <Shield className="h-4 w-4" />;
    case SecurityLevel.QUANTUM_AIDED:
      return <Key className="h-4 w-4" />;
    case SecurityLevel.POST_QUANTUM:
    case SecurityLevel.STANDARD_AES:
      return <Lock className="h-4 w-4" />;
    default:
      return <Lock className="h-4 w-4" />;
  }
};

const getSecurityColor = (level: number) => {
  switch (level) {
    case SecurityLevel.QUANTUM:
      return 'bg-primary text-primary-foreground';
    case SecurityLevel.QUANTUM_AIDED:
      return 'bg-chart-2 text-background';
    case SecurityLevel.POST_QUANTUM:
      return 'bg-chart-3 text-background';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export default function EmailComposer({ onSend, isLoading }: EmailComposerProps) {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [securityLevel, setSecurityLevel] = useState<string>('1');
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (to && subject && body) {
      onSend({
        to,
        subject,
        body,
        securityLevel: parseInt(securityLevel),
        attachments,
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newAttachments = Array.from(files).map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
      }));
      setAttachments(prev => [...prev, ...newAttachments]);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const selectedLevel = parseInt(securityLevel);

  return (
    <div className="p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Compose Secure Message
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* To Field */}
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <Input
                id="to"
                data-testid="input-to"
                type="email"
                placeholder="recipient@example.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                required
              />
            </div>

            {/* Subject Field */}
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                data-testid="input-subject"
                type="text"
                placeholder="Enter email subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            {/* Security Level Selection */}
            <div className="space-y-2">
              <Label>Security Level</Label>
              <Select value={securityLevel} onValueChange={setSecurityLevel}>
                <SelectTrigger data-testid="select-security-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SecurityLevelNames).map(([level, name]) => (
                    <SelectItem key={level} value={level}>
                      <div className="flex items-center gap-2">
                        {getSecurityIcon(parseInt(level))}
                        <span>Level {level} - {name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={getSecurityColor(selectedLevel)}>
                  {getSecurityIcon(selectedLevel)}
                  <span className="ml-1">{SecurityLevelNames[selectedLevel as keyof typeof SecurityLevelNames]}</span>
                </Badge>
              </div>
            </div>

            {/* Message Body */}
            <div className="space-y-2">
              <Label htmlFor="body">Message</Label>
              <Textarea
                id="body"
                data-testid="textarea-body"
                placeholder="Type your secure message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="min-h-[200px] resize-none"
                required
              />
            </div>

            {/* Attachments */}
            <div className="space-y-2">
              <Label>Attachments</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-4">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  data-testid="input-file"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Upload className="h-6 w-6" />
                  <span className="text-sm">Click to upload files</span>
                  <span className="text-xs">Files will be encrypted with selected security level</span>
                </label>
              </div>
              
              {attachments.length > 0 && (
                <div className="space-y-2">
                  {attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center justify-between p-2 bg-muted rounded-md"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm font-medium">{attachment.name}</span>
                        <span className="text-xs text-muted-foreground">({attachment.size})</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeAttachment(attachment.id)}
                        data-testid={`button-remove-attachment-${attachment.id}`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Send Button */}
            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                data-testid="button-save-draft"
              >
                Save Draft
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !to || !subject || !body}
                data-testid="button-send-quantum"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Encrypting...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    {getSecurityIcon(selectedLevel)}
                    Send Secure Message
                  </div>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}