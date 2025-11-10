import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true, // 1. Convert to standalone
  imports: [
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  animations: [
    // Use :enter for a cleaner, modern syntax
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('800ms 300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('stagger', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [
            animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class Home {
  skills = [
    {
      icon: 'code',
      title: 'Backend Development',
      text: 'Java, Spring Boot, Node.js, Python'
    },
    {
      icon: 'web',
      title: 'Frontend Development',
      text: 'Angular, Next.js, TypeScript'
    },
    {
      icon: 'cloud_queue', // Changed icon for better visual
      title: 'Cloud & DevOps',
      text: 'AWS, Docker, CI/CD'
    }
  ];
}
