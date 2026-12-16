import { Component } from '@angular/core';
import { Menu } from './menu/menu';
import { appTitleProvider } from './app.token';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Menu, RouterOutlet],
  providers: [appTitleProvider],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}