import { Shield, Key, Lock, Paperclip, Reply, Forward, Trash2, User } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SecurityLevel, SecurityLevelNames } from '@shared/schema';

interface EmailViewerProps {
  email: {
    id: string;
    from: string;
    to: string;
    subject: string;
    body: string;
    timestamp: string;
    securityLevel: number;
    attachments?: { name: string; size: string }[];
  } | null;
  onReply?: (emailId: string) => void;
  onForward?: (emailId: string) => void;
  onDelete?: (emailId: string) => void;
}

const getSecurityIcon = (level: number) => {
  switch (level) {
    case SecurityLevel.QUANTUM:
      return <Shield className="h-4 w-4 text-primary" />;
    case SecurityLevel.QUANTUM_AIDED:
      return <Key className="h-4 w-4 text-chart-2" />;
    case SecurityLevel.POST_QUANTUM:
      return <Lock className="h-4 w-4 text-chart-3" />;
    default:
      return <Lock className="h-4 w-4 text-muted-foreground" />;
  }
};

const getSecurityColor = (level: number) => {
  switch (level) {
    case SecurityLevel.QUANTUM:
      return 'bg-primary/10 text-primary border-primary/20';
    case SecurityLevel.QUANTUM_AIDED:
      return 'bg-chart-2/10 text-chart-2 border-chart-2/20';
    case SecurityLevel.POST_QUANTUM:
      return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

export default function EmailViewer({ email, onReply, onForward, onDelete }: EmailViewerProps) {
  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <Lock className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-2">Select an email</h3>
          <p className="text-sm">Choose an email from your inbox to view its encrypted content</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <Card className="flex-1 m-4 border-border">
        <CardHeader className="border-b border-border">
          {/* Email Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-foreground">{email.subject}</h1>
              <div className="flex items-center gap-2">
                <Badge className={`${getSecurityColor(email.securityLevel)} text-xs`}>
                  {getSecurityIcon(email.securityLevel)}
                  <span className="ml-1">{SecurityLevelNames[email.securityLevel as keyof typeof SecurityLevelNames]}</span>
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
                  <User className="h-5 w-5 text-sidebar-accent-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{email.from}</p>
                  <p className="text-sm text-muted-foreground">to {email.to}</p>
                </div>
              </div>
              <div className="ml-auto text-sm text-muted-foreground">
                {email.timestamp}
              </div>
            </div>

            {/* Attachments */}
            {email.attachments && email.attachments.length > 0 && (
              <div className="flex items-center gap-2">
                <Paperclip className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-wrap gap-2">
                  {email.attachments.map((attachment, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {attachment.name} ({attachment.size})
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReply?.(email.id)}
                data-testid="button-reply"
              >
                <Reply className="h-3 w-3 mr-1" />
                Reply
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onForward?.(email.id)}
                data-testid="button-forward"
              >
                <Forward className="h-3 w-3 mr-1" />
                Forward
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete?.(email.id)}
                data-testid="button-delete"
              >
                <Trash2 className="h-3 w-3 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {/* Email Body */}
          <div className="prose prose-sm max-w-none text-foreground">
            <div className="whitespace-pre-wrap leading-relaxed">
              {email.body}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}