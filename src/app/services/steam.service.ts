import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SteamService {
  // Em desenvolvimento usa o proxy (/api), em produção usa a URL completa
  private baseUrl = environment.production 
    ? 'https://store.steampowered.com/api'
    : '/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Accept': 'application/json',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    });
  }

  search(term: string, country = 'br', lang = 'portuguese'): Observable<any> {
    if (!term || !term.trim()) {
      return throwError(() => new Error('Termo de busca não pode estar vazio'));
    }

    const params = new HttpParams()
      .set('cc', country)
      .set('l', lang)
      .set('term', term.trim());

    const headers = this.getHeaders();

    return this.http.get<any>(`${this.baseUrl}/storesearch/`, { 
      params, 
      headers,
      withCredentials: false 
    }).pipe(
      map((response) => {
        if (response && response.items) {
          return response;
        }
        return { items: [] };
      }),
      catchError((error) => {
        console.error('Erro na busca Steam:', error);
        let errorMessage = 'Erro ao buscar jogos na Steam.';
        
        if (error.status === 0) {
          errorMessage = 'Erro de conexão. Verifique sua internet.';
        } else if (error.status === 404) {
          errorMessage = 'Endpoint não encontrado.';
        } else if (error.status >= 500) {
          errorMessage = 'Erro no servidor da Steam. Tente novamente mais tarde.';
        } else if (error.error) {
          errorMessage = error.error.message || errorMessage;
        }
        
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  getDetails(appid: string | number, country = 'br', lang = 'portuguese'): Observable<any> {
    if (!appid) {
      return throwError(() => new Error('AppID não pode estar vazio'));
    }

    const params = new HttpParams()
      .set('appids', appid.toString())
      .set('cc', country)
      .set('l', lang);

    const headers = this.getHeaders();

    return this.http.get<any>(`${this.baseUrl}/appdetails`, { 
      params, 
      headers,
      withCredentials: false 
    }).pipe(
      map((response) => {
        const appidStr = appid.toString();
        if (response && response[appidStr]) {
          return response;
        }
        return { [appidStr]: { success: false, data: null } };
      }),
      catchError((error) => {
        console.error('Erro ao buscar detalhes Steam:', error);
        let errorMessage = 'Erro ao buscar detalhes do jogo.';
        
        if (error.status === 0) {
          errorMessage = 'Erro de conexão. Verifique sua internet.';
        } else if (error.status === 404) {
          errorMessage = 'Jogo não encontrado.';
        } else if (error.status >= 500) {
          errorMessage = 'Erro no servidor da Steam. Tente novamente mais tarde.';
        } else if (error.error) {
          errorMessage = error.error.message || errorMessage;
        }
        
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}
