import { useState } from 'react';
import { Lock, Shield, Key, Clock, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SecurityLevel, SecurityLevelNames } from '@shared/schema';

interface EmailItem {
  id: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  securityLevel: number;
  isRead: boolean;
  attachments?: number;
}

interface EmailListProps {
  emails: EmailItem[];
  selectedEmailId?: string;
  onSelectEmail: (emailId: string) => void;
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

export default function EmailList({ emails, selectedEmailId, onSelectEmail }: EmailListProps) {
  return (
    <div className="space-y-2 p-4">
      {emails.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Lock className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No emails found</p>
          <p className="text-sm">Your secure inbox is empty</p>
        </div>
      ) : (
        emails.map((email) => (
          <Card 
            key={email.id}
            className={`cursor-pointer transition-all hover-elevate border ${
              selectedEmailId === email.id 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-primary/30'
            } ${!email.isRead ? 'bg-accent/20' : ''}`}
            onClick={() => onSelectEmail(email.id)}
            data-testid={`email-item-${email.id}`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
                    <User className="h-4 w-4 text-sidebar-accent-foreground" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className={`text-sm font-medium truncate ${
                      email.isRead ? 'text-foreground' : 'text-primary font-semibold'
                    }`}>
                      {email.from}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-xs ${getSecurityColor(email.securityLevel)}`}>
                        {getSecurityIcon(email.securityLevel)}
                        <span className="ml-1">L{email.securityLevel}</span>
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {email.timestamp}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className={`text-sm font-medium mb-1 truncate ${
                    email.isRead ? 'text-foreground' : 'text-primary'
                  }`}>
                    {email.subject}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground truncate">
                    {email.preview}
                  </p>
                  
                  {email.attachments && email.attachments > 0 && (
                    <div className="mt-2">
                      <Badge variant="secondary" className="text-xs">
                        📎 {email.attachments} attachment{email.attachments > 1 ? 's' : ''}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}