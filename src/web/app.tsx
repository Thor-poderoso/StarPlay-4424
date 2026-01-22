import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import Index from "./pages/index";
import Games from "./pages/games";
import Profile from "./pages/profile";
import Store from "./pages/store";
import Blog from "./pages/blog";
import Contact from "./pages/contact";
import Login from "./pages/login";
import Register from "./pages/register";
import PlayTrivia from "./pages/play/trivia";
import PlayRoulette from "./pages/play/roulette";
import PlayChess from "./pages/play/chess";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/games" component={Games} />
        <Route path="/profile" component={Profile} />
        <Route path="/store" component={Store} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/play/trivia" component={PlayTrivia} />
        <Route path="/play/roulette" component={PlayRoulette} />
        <Route path="/play/chess" component={PlayChess} />
      </Switch>
    </Provider>
  );
}

export default App;
