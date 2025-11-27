import "./App.css";
import { TwitterFollowCard } from "./TwitterFollowCard";

export function App() {
  return (
    <>
      <section className="App">
        <TwitterFollowCard isFollowing userName="midudev" name="Miguel Angel Durán" initialIsFollowing={true} />
        <TwitterFollowCard isFollowing={false} userName="pheralb" name="Pablo Hernandez"/>
      </section>
    </>
  );
}
