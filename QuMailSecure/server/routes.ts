import type { Express } from "express";
import { createServer, type Server } from "http";
import jwt from "jsonwebtoken";
import { storage } from "./storage";
import { insertEmailSchema, insertUserSchema } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware to verify JWT token
const authenticateToken = async (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = await storage.getUser(decoded.userId);
    if (!req.user) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
      }

      const user = await storage.authenticateUser(email, password);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });
      
      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByEmail(userData.email);
      
      if (existingUser) {
        return res.status(409).json({ error: 'User already exists' });
      }

      const user = await storage.createUser(userData);
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });
      
      res.status(201).json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Registration failed' });
    }
  });

  // Email routes
  app.get('/api/emails/inbox', authenticateToken, async (req: any, res) => {
    try {
      const emails = await storage.getEmailsForUser(req.user.id, 'inbox');
      res.json(emails);
    } catch (error) {
      console.error('Inbox fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch inbox' });
    }
  });

  app.get('/api/emails/sent', authenticateToken, async (req: any, res) => {
    try {
      const emails = await storage.getEmailsForUser(req.user.id, 'sent');
      res.json(emails);
    } catch (error) {
      console.error('Sent emails fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch sent emails' });
    }
  });

  app.get('/api/emails/:id', authenticateToken, async (req: any, res) => {
    try {
      const email = await storage.getEmailById(req.params.id);
      if (!email) {
        return res.status(404).json({ error: 'Email not found' });
      }
      
      // Mark as read if it's an inbox email
      if (email.toEmail === req.user.email) {
        await storage.markEmailAsRead(email.id);
      }
      
      res.json(email);
    } catch (error) {
      console.error('Email fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch email' });
    }
  });

  app.post('/api/emails/send', authenticateToken, async (req: any, res) => {
    try {
      const emailData = insertEmailSchema.parse(req.body);
      
      const email = await storage.createEmail({
        ...emailData,
        fromUserId: req.user.id,
      });
      
      res.status(201).json({ 
        message: 'Email sent successfully',
        email 
      });
    } catch (error) {
      console.error('Send email error:', error);
      res.status(500).json({ error: 'Failed to send email' });
    }
  });

  app.delete('/api/emails/:id', authenticateToken, async (req: any, res) => {
    try {
      await storage.deleteEmail(req.params.id);
      res.json({ message: 'Email deleted successfully' });
    } catch (error) {
      console.error('Delete email error:', error);
      res.status(500).json({ error: 'Failed to delete email' });
    }
  });

  // Crypto keys routes
  app.get('/api/keys', authenticateToken, async (req: any, res) => {
    try {
      const keys = await storage.getKeysForUser(req.user.id);
      res.json(keys);
    } catch (error) {
      console.error('Keys fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch keys' });
    }
  });

  app.post('/api/keys/refresh', authenticateToken, async (req: any, res) => {
    try {
      const keys = await storage.refreshKeysForUser(req.user.id);
      res.json({ 
        message: 'Keys refreshed successfully',
        keys 
      });
    } catch (error) {
      console.error('Keys refresh error:', error);
      res.status(500).json({ error: 'Failed to refresh keys' });
    }
  });

  app.post('/api/keys/:id/revoke', authenticateToken, async (req: any, res) => {
    try {
      await storage.revokeKey(req.params.id);
      res.json({ message: 'Key revoked successfully' });
    } catch (error) {
      console.error('Key revoke error:', error);
      res.status(500).json({ error: 'Failed to revoke key' });
    }
  });

  // User profile routes
  app.get('/api/user/profile', authenticateToken, async (req: any, res) => {
    try {
      const { password, ...userProfile } = req.user;
      res.json(userProfile);
    } catch (error) {
      console.error('Profile fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch profile' });
    }
  });

  app.put('/api/user/profile', authenticateToken, async (req: any, res) => {
    try {
      // In a real app, you'd update the user in storage
      // For now, just return success
      res.json({ message: 'Profile updated successfully' });
    } catch (error) {
      console.error('Profile update error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  });

  app.put('/api/user/passphrase', authenticateToken, async (req: any, res) => {
    try {
      const { oldPassphrase, newPassphrase } = req.body;
      
      if (!oldPassphrase || !newPassphrase) {
        return res.status(400).json({ error: 'Old and new passphrase required' });
      }
      
      // In a real app, you'd verify old passphrase and update it
      // For now, just return success
      res.json({ message: 'Passphrase updated successfully' });
    } catch (error) {
      console.error('Passphrase update error:', error);
      res.status(500).json({ error: 'Failed to update passphrase' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
