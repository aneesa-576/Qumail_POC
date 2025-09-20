import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Key, Lock, RefreshCw, Copy, Eye, EyeOff, Trash2 } from 'lucide-react';

interface CryptoKeyItem {
  id: string;
  type: 'quantum' | 'aes' | 'pqc';
  bitLength: number;
  status: 'active' | 'revoked' | 'expired';
  createdAt: string;
  fingerprint: string;
  keyData?: string;
}

interface KeyManagerProps {
  keys: CryptoKeyItem[];
  onRefreshKeys: () => void;
  onRevokeKey: (keyId: string) => void;
  isLoading?: boolean;
}

const getKeyIcon = (type: string) => {
  switch (type) {
    case 'quantum':
      return <Shield className="h-4 w-4 text-primary" />;
    case 'aes':
      return <Lock className="h-4 w-4 text-chart-3" />;
    case 'pqc':
      return <Key className="h-4 w-4 text-chart-2" />;
    default:
      return <Lock className="h-4 w-4 text-muted-foreground" />;
  }
};

const getKeyTypeColor = (type: string) => {
  switch (type) {
    case 'quantum':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'aes':
      return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
    case 'pqc':
      return 'bg-chart-2/10 text-chart-2 border-chart-2/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-chart-2/10 text-chart-2 border-chart-2/20';
    case 'revoked':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'expired':
      return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

export default function KeyManager({ keys, onRefreshKeys, onRevokeKey, isLoading }: KeyManagerProps) {
  const [showKeyData, setShowKeyData] = useState<{ [keyId: string]: boolean }>({});

  const toggleKeyVisibility = (keyId: string) => {
    setShowKeyData(prev => ({
      ...prev,
      [keyId]: !prev[keyId]
    }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    console.log('Copied to clipboard');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Key className="h-6 w-6" />
            Key Manager
          </h1>
          <p className="text-muted-foreground">Manage your cryptographic keys and certificates</p>
        </div>
        <Button
          onClick={onRefreshKeys}
          disabled={isLoading}
          variant="outline"
          data-testid="button-refresh-keys"
        >
          {isLoading ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Keys
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-4">
        {keys.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Key className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No cryptographic keys found</p>
              <p className="text-sm text-muted-foreground">Keys will be generated automatically when you send secure emails</p>
            </CardContent>
          </Card>
        ) : (
          keys.map((key) => (
            <Card key={key.id} className="border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {getKeyIcon(key.type)}
                    {key.type.toUpperCase()} Key
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={getKeyTypeColor(key.type)}>
                      {key.type.toUpperCase()}
                    </Badge>
                    <Badge className={getStatusColor(key.status)}>
                      {key.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Key ID</p>
                    <p className="font-mono text-xs">{key.id}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Bit Length</p>
                    <p className="font-semibold">{key.bitLength} bits</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Created</p>
                    <p>{key.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className={`font-medium ${
                      key.status === 'active' ? 'text-chart-2' : 
                      key.status === 'revoked' ? 'text-destructive' : 'text-chart-3'
                    }`}>
                      {key.status.charAt(0).toUpperCase() + key.status.slice(1)}
                    </p>
                  </div>
                </div>

                {/* Fingerprint */}
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Fingerprint</p>
                  <div className="flex items-center gap-2">
                    <code className="bg-muted px-2 py-1 rounded text-xs font-mono flex-1">
                      {key.fingerprint}
                    </code>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => copyToClipboard(key.fingerprint)}
                      data-testid={`button-copy-fingerprint-${key.id}`}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Key Data (optional, for demo) */}
                {key.keyData && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-muted-foreground text-sm">Key Data</p>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => toggleKeyVisibility(key.id)}
                        data-testid={`button-toggle-key-${key.id}`}
                      >
                        {showKeyData[key.id] ? (
                          <EyeOff className="h-3 w-3" />
                        ) : (
                          <Eye className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    {showKeyData[key.id] ? (
                      <div className="flex items-center gap-2">
                        <code className="bg-muted px-2 py-1 rounded text-xs font-mono flex-1 break-all">
                          {key.keyData}
                        </code>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => copyToClipboard(key.keyData!)}
                          data-testid={`button-copy-key-${key.id}`}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <code className="bg-muted px-2 py-1 rounded text-xs font-mono block">
                        ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
                      </code>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2">
                  {key.status === 'active' && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => onRevokeKey(key.id)}
                      data-testid={`button-revoke-key-${key.id}`}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Revoke Key
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}