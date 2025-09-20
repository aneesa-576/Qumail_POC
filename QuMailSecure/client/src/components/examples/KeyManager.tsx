import KeyManager from '../KeyManager';

export default function KeyManagerExample() {
  // todo: remove mock functionality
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
    {
      id: 'pqc-003',
      type: 'pqc' as const,
      bitLength: 1024,
      status: 'revoked' as const,
      createdAt: '2024-01-10',
      fingerprint: 'SHA256:cG9zdCBxdWFudHVtIGNyeXB0byBrZXkgZmluZ2VycHJpbnQ',
    },
  ];

  const handleRefreshKeys = () => {
    console.log('Refreshing keys...');
  };

  const handleRevokeKey = (keyId: string) => {
    console.log('Revoking key:', keyId);
  };

  return (
    <KeyManager
      keys={mockKeys}
      onRefreshKeys={handleRefreshKeys}
      onRevokeKey={handleRevokeKey}
    />
  );
}