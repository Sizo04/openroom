import { SignIn } from "./components/SignIn";
import { Chat } from "./components/Chat";
import { auth } from "./firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import "../src/App.css";

function App() {
  const [user] = useAuthState(auth);

  return <section>{user ? <Chat /> : <SignIn />}</section>;
}

export default App;
