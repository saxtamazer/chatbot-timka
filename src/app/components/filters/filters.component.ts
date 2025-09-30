import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Subject as ApiSubject, Faculty } from '../../services/api.service';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.css']
})
export class FiltersComponent implements OnInit, OnChanges {
  @Input() subjects: ApiSubject[] | null = [];
  @Input() faculties: Faculty[] | null = [];
  @Output() filtersChanged = new EventEmitter<any>();

  filterForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      subjects: this.fb.array([]),
      faculty: [''],
      passing_score__lte: [310],
      tuition_fee__lte: [600000]
    });
  }

  get subjectsFormArray() { return this.filterForm.controls['subjects'] as FormArray; }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subjects'] && this.subjects) {
      this.subjectsFormArray.clear();
      this.subjects.forEach(() => this.subjectsFormArray.push(this.fb.control(false)));
    }
  }

  ngOnInit(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
    ).subscribe(values => {
      const selectedSubjects = this.filterForm.value.subjects
        .map((checked: boolean, i: number) => checked ? this.subjects?.[i].id : null)
        .filter((v: number | null) => v !== null);
      const filters = { ...values, subjects: selectedSubjects };
      this.filtersChanged.emit(filters);
    });
  }
}
