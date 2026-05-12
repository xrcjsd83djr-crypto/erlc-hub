import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import Weapons from "./pages/Weapons";
import Comparison from "./pages/Comparison";
import Builds from "./pages/Builds";
import Guides from "./pages/Guides";
import Calculator from "./pages/Calculator";
import Leaderboard from "./pages/Leaderboard";
import Community from "./pages/Community";


function Router() {
  return (
    <Switch>
      <Route path={"\\"} component={Home} />
      <Route path="/vehicles" component={Vehicles} />
      <Route path="/weapons" component={Weapons} />
      <Route path="/comparison" component={Comparison} />
      <Route path="/builds" component={Builds} />
      <Route path="/guides" component={Guides} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/community" component={Community} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
