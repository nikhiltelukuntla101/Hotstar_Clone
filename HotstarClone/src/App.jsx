import Header from "./components/header";
import Admin from "./components/Admin";
import Login from "./components/Login";

export default function App() {
  let content;
  let isLoggedin = false; // ✅ Use lowercase 'true'

  if (!isLoggedin) {
    content = Admin; // ✅ Show Admin if logged in
  } else {
    content = Login;
  }

  const ContentComponent = content; // ✅ Capitalized function component

  return (
    <>
      <ContentComponent />
      <Header />
      <h1>Hello This is My First React app</h1>
    </>
  );
}
