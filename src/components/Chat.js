import React, { useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, orderBy, limit, addDoc } from "firebase/firestore";
import { useCollectionData } from "react-firebase-hooks/firestore";
import { signOut as firebaseSignOut } from "firebase/auth";
import ChatMessage from "./ChatMessage";
import firebase from "firebase/compat/app";

export const Chat = () => {
  const messagesRef = collection(db, "messages");

  const messagesQuery = query(messagesRef, orderBy("createdAt"), limit(25));

  const [messages, loading, error] = useCollectionData(messagesQuery);

  const [formValue, setFormValue] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();
    const { uid, photoURL } = auth.currentUser;

    await addDoc(messagesRef, {
      text: formValue,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      uid,
      photoURL,
    });

    setFormValue("");
  };

  const signOut = () => firebaseSignOut(auth);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <>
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
      <div>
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
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={formValue}
          onChange={(e) => setFormValue(e.target.value)}
          placeholder="Message..."
        ></input>
        <button type="submit"> Send</button>
      </form>
    </>
  );
};
