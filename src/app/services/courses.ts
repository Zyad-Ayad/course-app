import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICourse } from '../models/ICourses';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Courses {
  private readonly baseUrl = `${environment.apiBaseUrl}/courses`;

  constructor(private http: HttpClient) {}

  getAllCourses(): Observable<ICourse[]> {
    return this.http.get<ICourse[]>(this.baseUrl);
  }

  getCoursesByCatID(catID: number): Observable<ICourse[]> {
    if (catID === 0) {
      return this.getAllCourses();
    }
    const url = `${this.baseUrl}?categoryId=${catID}`;
    return this.http.get<ICourse[]>(url);
  }

  getCourseByID(courseID: number): Observable<ICourse> {
    const url = `${this.baseUrl}/${courseID}`;
    return this.http.get<ICourse>(url);
  }

  addCourse(course: ICourse): Observable<ICourse> {
    return this.http.post<ICourse>(this.baseUrl, course);
  }

  updateCourse(courseID: number, course: ICourse): Observable<ICourse> {
    const url = `${this.baseUrl}/${courseID}`;
    return this.http.put<ICourse>(url, course);
  }

  deleteCourse(courseID: number): Observable<void> {
    const url = `${this.baseUrl}/${courseID}`;
    return this.http.delete<void>(url);
  }
}

