import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerList', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [
            animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class About {
  skills = [
    { icon: 'code', name: 'Full Stack Development', description: 'Membangun aplikasi web dari frontend hingga backend.' },
    { icon: 'design_services', name: 'UI/UX Principles', description: 'Menerapkan prinsip desain untuk pengalaman pengguna yang intuitif.' },
    { icon: 'cloud', name: 'Cloud Deployment', description: 'Mendeploy dan mengelola aplikasi di platform cloud.' },
    { icon: 'storage', name: 'Database Management', description: 'Merancang dan mengoptimalkan solusi database.' },
    { icon: 'build', name: 'Problem Solving', description: 'Menganalisis masalah dan menemukan solusi yang efektif.' },
    { icon: 'group', name: 'Team Collaboration', description: 'Bekerja sama dalam tim untuk mencapai tujuan bersama.' }
  ];
}
