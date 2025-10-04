import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserAppComponent } from "./components/user-app.component";

@Component({
  selector: 'app-root',
  imports: [RouterModule, UserAppComponent],
  templateUrl: './app.component.html'
})
export class App {
  protected readonly title = signal('5-user-app');
}
