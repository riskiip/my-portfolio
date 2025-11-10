import { Routes } from '@angular/router';
import {Home} from './features/home/home';
import {Project} from './features/projects/project/project';
import {Contact} from './features/contact/contact';
import {About} from './features/about/about';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home | MyPortfolio'
  },
  {
    path: 'projects',
    component: Project,
    title: 'Projects | MyPortfolio'
  },
  {
    path: 'about',
    component: About,
    title: 'About Me | MyPortfolio'
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact | MyPortfolio'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
