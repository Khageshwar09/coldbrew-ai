import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

type EmailData = {
  prospectName: string;
  company: string;
  jobTitle: string;
  website: string;
  linkedin: string;
  prompt: string;
  template: string; // ✅ Added
  generatedEmail: string;
  tone: string;
  length: string;
};

export async function saveEmail(
  uid: string,
  data: EmailData
) {
  return await addDoc(
    collection(db, "users", uid, "emails"),
    {
      ...data,
      createdAt: serverTimestamp(),
    }
  );
}