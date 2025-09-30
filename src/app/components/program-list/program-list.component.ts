import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Program } from '../../services/api.service';

@Component({
  selector: 'app-program-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './program-list.component.html',
  styleUrls: ['./program-list.component.css']
})
export class ProgramListComponent {
  @Input() programs: Program[] = [];
  @Input() isLoading = true;
}
