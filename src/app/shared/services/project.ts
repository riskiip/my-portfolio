import { Injectable } from '@angular/core';
import {ProjectModel} from '../models/project.model';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private mockProjects: ProjectModel[] = [
    {
      id: '1',
      title: 'Wedding Invitation Web',
      description: 'Platform undangan pernikahan digital dengan Next.js dan UI kloning Instagram.',
      imageUrl: 'https://images.unsplash.com/photo-1511285560921-4c42a490e067?crop=entropy&w=400&h=300',
      tags: ['Next.js', 'TypeScript', 'SCSS'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: '2',
      title: 'Livescore Website',
      description: 'Website livescore sepak bola real-time, mirip dengan Flashscore.',
      imageUrl: 'https://images.unsplash.com/photo-1517433456452-f9633a87536b?crop=entropy&w=400&h=300',
      tags: ['Angular', 'Firebase', 'Realtime'],
      githubUrl: '#',
    },
    {
      id: '3',
      title: 'Linktree Clone (Saji Kitchen)',
      description: 'Kloning Linktree sederhana untuk bisnis Dimsum Mentai menggunakan Next.js.',
      imageUrl: 'https://images.unsplash.com/photo-1611078489936-5d6b4630327c?crop=entropy&w=400&h=300',
      tags: ['Next.js', 'Vercel', 'Portfolio'],
      githubUrl: '#',
    }
  ];

  constructor() { }

  getProjects(): Observable<ProjectModel[]> {
    return of(this.mockProjects); // 'of' mengubah data jadi Observable
  }
}
