import { type User, type InsertUser, type Email, type InsertEmail, type CryptoKey, type InsertCryptoKey } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  authenticateUser(email: string, password: string): Promise<User | null>;
  
  // Email methods
  getEmailsForUser(userId: string, type: 'inbox' | 'sent'): Promise<Email[]>;
  createEmail(email: InsertEmail & { fromUserId: string }): Promise<Email>;
  getEmailById(id: string): Promise<Email | undefined>;
  markEmailAsRead(id: string): Promise<void>;
  deleteEmail(id: string): Promise<void>;
  
  // Crypto key methods
  getKeysForUser(userId: string): Promise<CryptoKey[]>;
  createKey(key: InsertCryptoKey & { userId: string }): Promise<CryptoKey>;
  revokeKey(id: string): Promise<void>;
  refreshKeysForUser(userId: string): Promise<CryptoKey[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private emails: Map<string, Email>;
  private cryptoKeys: Map<string, CryptoKey>;

  constructor() {
    this.users = new Map();
    this.emails = new Map();
    this.cryptoKeys = new Map();
    this.initializeMockData();
  }

  private async initializeMockData() {
    // Create default user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const defaultUser: User = {
      id: 'user-1',
      email: 'alex.chen@example.com',
      name: 'Alex Chen',
      password: hashedPassword,
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create mock emails
    const mockEmails: Email[] = [
      {
        id: 'email-1',
        fromUserId: 'external-user',
        toEmail: defaultUser.email,
        subject: 'Quarterly Security Review - Confidential',
        encryptedBody: 'Please review the attached security audit report for Q4...',
        securityLevel: 1,
        attachments: [{ name: 'Q4_Security_Audit.pdf', encryptedData: 'encrypted_data_1' }] as { name: string; encryptedData: string }[],
        isRead: 0,
        createdAt: new Date(),
      },
      {
        id: 'email-2',
        fromUserId: 'external-user-2',
        toEmail: defaultUser.email,
        subject: 'Project Update - Encryption Implementation',
        encryptedBody: 'The new quantum encryption module has been completed and is ready...',
        securityLevel: 2,
        attachments: [{ name: 'Implementation_Report.docx', encryptedData: 'encrypted_data_2' }],
        isRead: 1,
        createdAt: new Date(),
      },
      {
        id: 'email-3',
        fromUserId: 'external-user-3',
        toEmail: defaultUser.email,
        subject: 'Account Security Alert',
        encryptedBody: 'We detected unusual activity on your account. Please verify...',
        securityLevel: 3,
        attachments: null,
        isRead: 0,
        createdAt: new Date(),
      },
    ];

    mockEmails.forEach(email => this.emails.set(email.id, email));

    // Create mock crypto keys
    const mockKeys: CryptoKey[] = [
      {
        id: 'key-1',
        userId: defaultUser.id,
        keyType: 'quantum',
        keyData: 'qtp://quantum.key.example/mock-quantum-key-data',
        bitLength: 2048,
        status: 'active',
        createdAt: new Date(),
      },
      {
        id: 'key-2',
        userId: defaultUser.id,
        keyType: 'aes',
        keyData: 'aes-256-gcm-mock-key-data',
        bitLength: 256,
        status: 'active',
        createdAt: new Date(),
      },
    ];

    mockKeys.forEach(key => this.cryptoKeys.set(key.id, key));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = { 
      ...insertUser, 
      id, 
      password: hashedPassword,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async authenticateUser(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async getEmailsForUser(userId: string, type: 'inbox' | 'sent'): Promise<Email[]> {
    const allEmails = Array.from(this.emails.values());
    
    if (type === 'inbox') {
      return allEmails.filter(email => email.toEmail === 'alex.chen@example.com');
    } else {
      return allEmails.filter(email => email.fromUserId === userId);
    }
  }

  async createEmail(emailData: InsertEmail & { fromUserId: string }): Promise<Email> {
    const id = randomUUID();
    const email: Email = {
      id,
      fromUserId: emailData.fromUserId,
      toEmail: emailData.toEmail,
      subject: emailData.subject,
      encryptedBody: emailData.encryptedBody,
      securityLevel: emailData.securityLevel,
      attachments: emailData.attachments ?? null,
      isRead: 0,
      createdAt: new Date(),
    };
    this.emails.set(id, email);
    return email;
  }

  async getEmailById(id: string): Promise<Email | undefined> {
    return this.emails.get(id);
  }

  async markEmailAsRead(id: string): Promise<void> {
    const email = this.emails.get(id);
    if (email) {
      email.isRead = 1;
      this.emails.set(id, email);
    }
  }

  async deleteEmail(id: string): Promise<void> {
    this.emails.delete(id);
  }

  async getKeysForUser(userId: string): Promise<CryptoKey[]> {
    return Array.from(this.cryptoKeys.values()).filter(key => key.userId === userId);
  }

  async createKey(keyData: InsertCryptoKey & { userId: string }): Promise<CryptoKey> {
    const id = randomUUID();
    const key: CryptoKey = {
      id,
      userId: keyData.userId,
      keyType: keyData.keyType,
      keyData: keyData.keyData,
      bitLength: keyData.bitLength,
      status: keyData.status ?? 'active',
      createdAt: new Date(),
    };
    this.cryptoKeys.set(id, key);
    return key;
  }

  async revokeKey(id: string): Promise<void> {
    const key = this.cryptoKeys.get(id);
    if (key) {
      key.status = 'revoked';
      this.cryptoKeys.set(id, key);
    }
  }

  async refreshKeysForUser(userId: string): Promise<CryptoKey[]> {
    // Generate new keys for demo purposes
    const newKey: CryptoKey = {
      id: randomUUID(),
      userId,
      keyType: 'aes',
      keyData: `aes-${Date.now()}-mock-key-data`,
      bitLength: 256,
      status: 'active',
      createdAt: new Date(),
    };
    
    this.cryptoKeys.set(newKey.id, newKey);
    return this.getKeysForUser(userId);
  }
}

export const storage = new MemStorage();
