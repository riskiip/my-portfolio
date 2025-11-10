import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { Observable } from 'rxjs';
import { ProjectModel } from '../../../shared/models/project.model';
import { AsyncPipe } from '@angular/common';
import { ProjectCard } from '../../../shared/components/project-card/project-card';
import {ProjectService} from '../../../shared/services/project';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [AsyncPipe, ProjectCard],
  templateUrl: './project.html',
  styleUrl: './project.scss',
  animations: [
    trigger('listAnimation', [
      transition(':increment', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger('100ms', [
            animate('600ms cubic-bezier(0.35, 0, 0.25, 1)',
              style({ opacity: 1, transform: 'translateY(0)' })
            )
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class Project implements OnInit {
  // Gunakan $ untuk menandakan Observable
  public projects$!: Observable<ProjectModel[]>;

  // Injeksi service (Prinsip 'D' - Dependency Injection)
  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projects$ = this.projectService.getProjects();
  }
}
