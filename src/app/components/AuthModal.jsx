"use client";

import { useState } from "react";
import {
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";

import { auth } from "../firebase";

export default function AuthModal({
  isOpen,
  onClose,
  defaultTab,
}) {
  console.log("AuthModal rendered", isOpen);
  if (!isOpen) return null;
 
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const googleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  const signup = async () => {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await sendEmailVerification(
        userCredential.user
      );

      alert(
        "Verification email sent. Please verify your email."
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div
  style={{
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 99999,
    background: "white",
    padding: "20px",
    maxWidth: "400px",
    width: "90%",
    border: "2px solid black",
    borderRadius: "10px",
  }}
>
    <button
  onClick={onClose}
  style={{
    float: "right",
    marginBottom: "10px"
  }}
>
  X
</button>
      <h2>Kedar Edits Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={signup}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        Sign Up
      </button>

      <button
        onClick={login}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        Login
      </button>

      <button
        onClick={googleLogin}
        style={{
          width: "100%",
          padding: "10px",
        }}
      >
        Continue with Google
      </button>
    </div>
  );
}