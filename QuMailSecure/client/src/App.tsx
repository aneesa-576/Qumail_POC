import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import NotFound from "@/pages/not-found";
import { AuthProvider, useAuth } from "@/hooks/useAuth";

// Components
import LoginForm from "@/components/LoginForm";
import AppSidebar from "@/components/AppSidebar";
import EmailList from "@/components/EmailList";
import EmailViewer from "@/components/EmailViewer";
import EmailComposer from "@/components/EmailComposer";
import KeyManager from "@/components/KeyManager";
import SettingsPage from "@/components/SettingsPage";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation('/login');
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

function LoginPage() {
  const { login, isLoading } = useAuth();
  const [location, setLocation] = useLocation();
  const [error, setError] = useState('');

  const handleLogin = async (email: string, password: string) => {
    setError('');
    const result = await login(email, password);
    
    if (result.success) {
      setLocation('/inbox');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <LoginForm onLogin={handleLogin} isLoading={isLoading} error={error} />
    </div>
  );
}

function QuMailApp() {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const [selectedEmailId, setSelectedEmailId] = useState<string | undefined>();
  
  // todo: remove mock functionality
  const mockEmails = [
    {
      id: '1',
      from: 'security@company.com',
      subject: 'Quarterly Security Review - Confidential',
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
  ];

  const mockSentEmails = [
    {
      id: '4',
      from: 'You',
      subject: 'Re: Security Protocol Update',
      preview: 'Thank you for the update. I have reviewed the new protocols...',
      timestamp: '2 days ago',
      securityLevel: 1,
      isRead: true,
    },
  ];

  const mockKeys = [
    {
      id: 'qk-001',
      type: 'quantum' as const,
      bitLength: 2048,
      status: 'active' as const,
      createdAt: '2024-01-15',
      fingerprint: 'SHA256:aGVsbG8gd29ybGQgdGhpcyBpcyBhIG1vY2sgZmluZ2VycHJpbnQ',
      keyData: 'qtp://quantum.key.example/aGVsbG8gd29ybGQgdGhpcyBpcyBhIG1vY2sga2V5',
    },
    {
      id: 'aes-002',
      type: 'aes' as const,
      bitLength: 256,
      status: 'active' as const,
      createdAt: '2024-01-14',
      fingerprint: 'SHA256:ZXhhbXBsZSBhZXMga2V5IGZpbmdlcnByaW50IGZvciBkZW1v',
    },
  ];

  const mockUser = {
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
  };

  useEffect(() => {
    if (location === '/') {
      setLocation('/inbox');
    }
  }, [location, setLocation]);

  const handleNavigate = (path: string) => {
    setLocation(path);
    setSelectedEmailId(undefined);
  };

  const handleSelectEmail = (emailId: string) => {
    setSelectedEmailId(emailId);
  };

  const getSelectedEmail = () => {
    if (location === '/sent') {
      return mockSentEmails.find(email => email.id === selectedEmailId);
    }
    return mockEmails.find(email => email.id === selectedEmailId);
  };

  const handleSendEmail = (email: any) => {
    console.log('Sending email:', email);
  };

  const handleRefreshKeys = () => {
    console.log('Refreshing keys...');
  };

  const handleRevokeKey = (keyId: string) => {
    console.log('Revoking key:', keyId);
  };

  const handleUpdateProfile = (profile: any) => {
    console.log('Updating profile:', profile);
  };

  const handleUpdatePassphrase = (oldPassphrase: string, newPassphrase: string) => {
    console.log('Updating passphrase');
  };

  const handleLogout = () => {
    logout();
    setLocation('/login');
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const renderMainContent = () => {
    switch (location) {
      case '/compose':
        return <EmailComposer onSend={handleSendEmail} />;
      case '/keys':
        return <KeyManager keys={mockKeys} onRefreshKeys={handleRefreshKeys} onRevokeKey={handleRevokeKey} />;
      case '/settings':
        return <SettingsPage user={user || mockUser} onUpdateProfile={handleUpdateProfile} onUpdatePassphrase={handleUpdatePassphrase} />;
      case '/sent':
        return (
          <div className="flex h-full">
            <div className="w-1/2 border-r border-border">
              <EmailList 
                emails={mockSentEmails}
                selectedEmailId={selectedEmailId}
                onSelectEmail={handleSelectEmail}
              />
            </div>
            <div className="w-1/2">
              <EmailViewer 
                email={getSelectedEmail() ? {
                  ...getSelectedEmail()!,
                  to: 'recipient@example.com',
                  body: 'This is a sample sent email body with secure content...'
                } : null}
              />
            </div>
          </div>
        );
      case '/inbox':
      default:
        return (
          <div className="flex h-full">
            <div className="w-1/2 border-r border-border">
              <EmailList 
                emails={mockEmails}
                selectedEmailId={selectedEmailId}
                onSelectEmail={handleSelectEmail}
              />
            </div>
            <div className="w-1/2">
              <EmailViewer 
                email={getSelectedEmail() ? {
                  ...getSelectedEmail()!,
                  to: user?.email || mockUser.email,
                  body: `Dear ${user?.name || mockUser.name},\n\nI hope this message finds you well. I am writing to inform you about our upcoming quarterly security review scheduled for next week.\n\nThe review will cover:\n• Current encryption protocols and their effectiveness\n• Quantum key distribution implementation status\n• Post-quantum cryptography migration timeline\n• Security incident analysis from Q4\n\nPlease find the detailed audit report attached. All materials are encrypted using our highest security level protocols to ensure confidentiality.\n\nWe will need to discuss the budget allocation for the quantum security upgrades and the timeline for full implementation across all communication channels.\n\nLooking forward to your feedback and insights.\n\nBest regards,\nSarah Mitchell\nChief Security Officer\nCompany Security Division\n\n---\nThis message was encrypted using Quantum Secure (OTP) protocol\nSecurity Level: Maximum | Encryption: AES-256 + Quantum OTP`
                } : null}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar activeRoute={location} onNavigate={handleNavigate} />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-2 border-b border-border">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                Secure Session Active - {user?.name || 'User'}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-hidden">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/inbox">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route path="/sent">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route path="/compose">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route path="/keys">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route path="/settings">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route path="/">
        <ProtectedRoute>
          <QuMailApp />
        </ProtectedRoute>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
