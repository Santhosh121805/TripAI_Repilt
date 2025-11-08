import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  // Google OAuth token verification endpoint
  app.post("/api/auth/google", async (req: Request, res: Response) => {
    try {
      const { id_token } = req.body as { id_token?: string };
      if (!id_token) return res.status(400).json({ message: "Missing id_token" });

      const ticket = await googleClient.verifyIdToken({
        idToken: id_token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload || !payload.email) return res.status(401).json({ message: "Invalid token" });

      const username = payload.email;
      let user = await storage.getUserByUsername(username);
      if (!user) {
        // storage schema expects a password field; for OAuth users we store an empty string
        user = await storage.createUser({ username, password: "" });
      }

      // Attach minimal user info to the session
      if (req.session) {
        (req.session as any).user = { id: user.id, username: user.username };
      }

      return res.json({ user: { id: user.id, username: user.username } });
    } catch (err) {
      console.error("/api/auth/google error", err);
      return res.status(500).json({ message: "Authentication failed" });
    }
  });

  // Return current authenticated user from session
  app.get("/api/me", (req: Request, res: Response) => {
    const user = req.session ? (req.session as any).user : undefined;
    if (!user) return res.status(401).json({ message: "Not authenticated" });
    return res.json({ user });
  });

  // Logout endpoint - destroys the session
  app.post("/api/auth/logout", (req: Request, res: Response) => {
    if (req.session) {
      req.session.destroy((err) => {
        if (err) {
          console.error("session destroy error", err);
          return res.status(500).json({ message: "Logout failed" });
        }
        res.clearCookie("connect.sid");
        return res.json({ ok: true });
      });
    } else {
      return res.json({ ok: true });
    }
  });

  return httpServer;
}
