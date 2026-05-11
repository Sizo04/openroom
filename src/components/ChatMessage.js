import { auth } from "../firebase";

const ChatMessage = ({ message, previousMessage }) => {
  const { text, uid, photoURL, displayName } = message;

  const messageSender = uid === auth.currentUser.uid ? "sent" : "received";

  const showAvatar = !previousMessage || previousMessage.uid !== uid;

  const grouped = previousMessage && previousMessage.uid === uid;

  return (
    <div className={`message ${messageSender} ${grouped ? "grouped" : ""}`}>
      <div className="avatar-and-name">
        {showAvatar && (
          <>
            <span className="message-user-name">{displayName}</span>

            {photoURL ? (
              <img
                src={photoURL}
                alt={displayName}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="avatar-fallback">
                {displayName?.charAt(0).toUpperCase()}
              </div>
            )}
          </>
        )}
      </div>
      <p className="text-message">{text}</p>
    </div>
  );
};

export default ChatMessage;
