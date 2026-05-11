import React, { useState, useRef, useEffect, useMemo } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { useCollection } from "react-firebase-hooks/firestore";
import { signOut as firebaseSignOut } from "firebase/auth";
import ChatMessage from "./ChatMessage";

export const Chat = () => {
  const messagesRef = collection(db, "messages");

  const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));

  const [snapshot, loading, error] = useCollection(messagesQuery);

  const messages = useMemo(() => {
    return (
      snapshot?.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) || []
    );
  }, [snapshot]);

  const [formValue, setFormValue] = useState("");

  const lastMsg = useRef(null);

  useEffect(() => {
    lastMsg.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!formValue.trim("")) return;

    const { uid, photoURL, displayName } = auth.currentUser;

    await addDoc(messagesRef, {
      text: formValue,
      createdAt: serverTimestamp(),
      uid,
      photoURL: photoURL || null,
      displayName: displayName || "Anonymous",
    });

    setFormValue("");
  };

  const signOut = () => firebaseSignOut(auth);

  if (loading) return <p>Loading...</p>;

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="chat-wrapper">
      <header>
        <div className="header-logo">
          <div className="logo-dot" />
          <span className="logo-text">Open Room</span>
        </div>

        {auth.currentUser && (
          <div className="header-user">
            <span className="user-name">{auth.currentUser.displayName}</span>

            <div className="avatar">
              {auth.currentUser.photoURL ? (
                <img
                  src={auth.currentUser.photoURL}
                  alt={auth.currentUser.displayName}
                  referrerPolicy="no-referrer"
                />
              ) : (
                auth.currentUser.displayName?.charAt(0).toUpperCase()
              )}
            </div>

            <button className="sign-out-btn" onClick={signOut}>
              Sign out
            </button>
          </div>
        )}
      </header>

      <div className="messages-container">
        {messages.map((message, index) => {
          const previousMessage = messages[index - 1];

          return (
            <ChatMessage
              key={message.id}
              message={message}
              previousMessage={previousMessage}
            />
          );
        })}

        <div ref={lastMsg} />
      </div>

      <form onSubmit={sendMessage} className="chat-form">
        <input
          value={formValue}
          onChange={(e) => setFormValue(e.target.value)}
          placeholder="Message..."
        />

        <button type="submit">Send</button>
      </form>
    </div>
  );
};
