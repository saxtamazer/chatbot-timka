import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Program {
  id: number; name: string; profile: string; faculty: string; code: string;
  passing_score: number | null; budget_places: number | null; tuition_fee: number | null; slug: string;
}
export interface Subject { id: number; name: string; }
export interface Faculty { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = '/api/chatbot'; 
  constructor(private http: HttpClient) { }

  getPrograms(filters: any): Observable<Program[]> {
    let params = new HttpParams();
    for (const key in filters) {
      const value = filters[key];
      if (value !== null && value !== '' && !(Array.isArray(value) && value.length === 0)) {
        if (Array.isArray(value)) {
          value.forEach((item: string) => { params = params.append(key, item); });
        } else {
          params = params.set(key, value);
        }
      }
    }
    return this.http.get<Program[]>(`${this.apiUrl}/programs/`, { params });
  }
  
  getSubjects(): Observable<Subject[]> { return this.http.get<Subject[]>(`${this.apiUrl}/subjects/`); }
  getFaculties(): Observable<Faculty[]> { return this.http.get<Faculty[]>(`${this.apiUrl}/faculties/`); }
}
