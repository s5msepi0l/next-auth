import crypto from "crypto";

export const users = [
  { id: 100, username: "bob", password: "password123", admin: false, createdAt: 1758619750586 }
]

export type session = {
  id: number;
  userID: number;
  signedIn: boolean;
}

export const sessions: Array<session> = []