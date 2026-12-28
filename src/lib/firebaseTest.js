
import {
  doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp
} from "firebase/firestore";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

import { db, auth } from "./firebase";

export async function testFirestoreConnection() {
  try {
    const testDoc = await getDoc(
      doc(db, "blogPosts", "VPn6lqhofLDT9NWCl55r")
    );

    if (testDoc.exists()) {
      console.log("Firebase connection successful!");
      console.log("Test post:", testDoc.data());
    } else {
      console.log("Connected, but test document not found.");
    }
  } catch (error) {
    console.error("Firestore connection failed:", error);
  }
}

export async function testFirestoreWrite(email, password) {
  try {
    // Sign in as administrator
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Authentication successful!");

    // Create a temporary test post
    const docRef = await addDoc(collection(db, "blogPosts"), {
      title: "Admin Dashboard Test",
      content: "Testing blog post creation through React.",
      status: "draft",
      createdAt: serverTimestamp()
    });

    console.log("Blog post created successfully!");
    console.log("Document ID:", docRef.id);

    return docRef.id;

  } catch (error) {
    console.error("Firebase write test failed:", error);
    throw error;
  }
}
