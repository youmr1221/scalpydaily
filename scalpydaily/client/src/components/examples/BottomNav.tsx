import { Route, Switch } from 'wouter';
import BottomNav from '../BottomNav';

export default function BottomNavExample() {
  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <Switch>
          <Route path="/">
            <p className="text-muted-foreground">Dashboard Page</p>
          </Route>
          <Route path="/calendar">
            <p className="text-muted-foreground">Calendar Page</p>
          </Route>
          <Route path="/settings">
            <p className="text-muted-foreground">Settings Page</p>
          </Route>
        </Switch>
      </div>
      <BottomNav />
    </div>
  );
}
