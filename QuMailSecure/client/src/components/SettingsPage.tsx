import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Settings, User, Shield, Bell, Palette, Key } from 'lucide-react';

interface SettingsPageProps {
  user: {
    name: string;
    email: string;
  };
  onUpdateProfile: (profile: { name: string; email: string }) => void;
  onUpdatePassphrase: (oldPassphrase: string, newPassphrase: string) => void;
}

export default function SettingsPage({ user, onUpdateProfile, onUpdatePassphrase }: SettingsPageProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [oldPassphrase, setOldPassphrase] = useState('');
  const [newPassphrase, setNewPassphrase] = useState('');
  const [confirmPassphrase, setConfirmPassphrase] = useState('');
  
  // Security settings
  const [autoLock, setAutoLock] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [keyRotation, setKeyRotation] = useState(true);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name, email });
  };

  const handlePassphraseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassphrase !== confirmPassphrase) {
      console.log('Passphrases do not match');
      return;
    }
    onUpdatePassphrase(oldPassphrase, newPassphrase);
    setOldPassphrase('');
    setNewPassphrase('');
    setConfirmPassphrase('');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6" />
          Settings
        </h1>
        <p className="text-muted-foreground">Manage your account and security preferences</p>
      </div>

      <div className="grid gap-6 max-w-4xl">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    data-testid="input-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    data-testid="input-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <Button type="submit" data-testid="button-update-profile">
                Update Profile
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Passphrase Update */}
            <div>
              <h4 className="font-medium mb-4">Update Security Passphrase</h4>
              <form onSubmit={handlePassphraseSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="old-passphrase">Current Passphrase</Label>
                    <Input
                      id="old-passphrase"
                      data-testid="input-old-passphrase"
                      type="password"
                      value={oldPassphrase}
                      onChange={(e) => setOldPassphrase(e.target.value)}
                      placeholder="Enter current passphrase"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-passphrase">New Passphrase</Label>
                    <Input
                      id="new-passphrase"
                      data-testid="input-new-passphrase"
                      type="password"
                      value={newPassphrase}
                      onChange={(e) => setNewPassphrase(e.target.value)}
                      placeholder="Enter new passphrase"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-passphrase">Confirm Passphrase</Label>
                    <Input
                      id="confirm-passphrase"
                      data-testid="input-confirm-passphrase"
                      type="password"
                      value={confirmPassphrase}
                      onChange={(e) => setConfirmPassphrase(e.target.value)}
                      placeholder="Confirm new passphrase"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={!oldPassphrase || !newPassphrase || !confirmPassphrase}
                  data-testid="button-update-passphrase"
                >
                  <Key className="h-4 w-4 mr-2" />
                  Update Passphrase
                </Button>
              </form>
            </div>

            <Separator />

            {/* Security Preferences */}
            <div className="space-y-4">
              <h4 className="font-medium">Security Preferences</h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-lock Session</p>
                    <p className="text-sm text-muted-foreground">Automatically lock after 15 minutes of inactivity</p>
                  </div>
                  <Switch
                    checked={autoLock}
                    onCheckedChange={setAutoLock}
                    data-testid="switch-auto-lock"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch
                    checked={twoFactorAuth}
                    onCheckedChange={setTwoFactorAuth}
                    data-testid="switch-two-factor"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Automatic Key Rotation</p>
                    <p className="text-sm text-muted-foreground">Periodically rotate encryption keys for enhanced security</p>
                  </div>
                  <Switch
                    checked={keyRotation}
                    onCheckedChange={setKeyRotation}
                    data-testid="switch-key-rotation"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive security alerts and updates via email</p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                  data-testid="switch-email-notifications"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-md">
              <div>
                <p className="font-medium">Delete Account</p>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account and all data. This action cannot be undone.
                </p>
              </div>
              <Button
                variant="destructive"
                data-testid="button-delete-account"
                onClick={() => console.log('Delete account clicked')}
              >
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}