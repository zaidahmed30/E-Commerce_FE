import { Service } from '@angular/core';
import{Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import{Observable} from 'rxjs';

@Injectable(
    
)
export class CategoryService {
    private apiUrl = 'https://localhost:7201/api/Categories';

    constructor(private http: HttpClient){}

    getCategories(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    getCategoryById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    postCategory(category: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, category);
    }

    putCategory(category: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${category.id}`, category);
    }

    deleteCategory(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/${id}`);
    }
}
