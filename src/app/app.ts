import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Footer} from './core/components/footer/footer';
import {Header} from './core/components/header/header';
import {Project} from './features/projects/project/project';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Project],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'rizki-portfolio';
}
