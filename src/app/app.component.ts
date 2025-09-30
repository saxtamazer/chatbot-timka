import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Program, Subject, Faculty } from './services/api.service';
import { FiltersComponent } from './components/filters/filters.component';
import { ProgramListComponent } from './components/program-list/program-list.component';
import { ChatPlaceholderComponent } from './components/chat-placeholder/chat-placeholder.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, FiltersComponent, ProgramListComponent, ChatPlaceholderComponent ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  programs: Program[] = [];
  subjects$!: Observable<Subject[]>;
  faculties$!: Observable<Faculty[]>;
  isLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.subjects$ = this.apiService.getSubjects();
    this.faculties$ = this.apiService.getFaculties();
    this.loadPrograms({});
  }

  loadPrograms(filters: any) {
    this.isLoading = true;
    this.apiService.getPrograms(filters).subscribe(data => {
      this.programs = data;
      this.isLoading = false;
    });
  }
  
  onFiltersChange(filters: any) { this.loadPrograms(filters); }
}
