import SettingsPage from '../SettingsPage';

export default function SettingsPageExample() {
  // todo: remove mock functionality
  const mockUser = {
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
  };

  const handleUpdateProfile = (profile: { name: string; email: string }) => {
    console.log('Updating profile:', profile);
  };

  const handleUpdatePassphrase = (oldPassphrase: string, newPassphrase: string) => {
    console.log('Updating passphrase');
  };

  return (
    <SettingsPage
      user={mockUser}
      onUpdateProfile={handleUpdateProfile}
      onUpdatePassphrase={handleUpdatePassphrase}
    />
  );
}