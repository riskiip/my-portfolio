import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { Observable } from 'rxjs';
import { ProjectModel } from '../../../shared/models/project.model';
import { AsyncPipe } from '@angular/common';
import { ProjectCard } from '../../../shared/components/project-card/project-card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {ProjectService} from '../../../shared/services/project'; // Import spinner

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [
    AsyncPipe,
    ProjectCard,
    MatProgressSpinnerModule // Add spinner to imports
  ],
  templateUrl: './project.html',
  styleUrl: './project.scss',
  animations: [
    trigger('listAnimation', [
      transition(':increment', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [
            animate('500ms ease-out',
              style({ opacity: 1, transform: 'translateY(0)' })
            )
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class Project implements OnInit {
  public projects$!: Observable<ProjectModel[]>;

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projects$ = this.projectService.getProjects();
  }
}
