import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LeagueController } from './league-controller.service';
import { map } from 'rxjs/operators';
import { GetLeagueByIdRequest, GetLeaguesResponse, LeagueDetailsDTO, LeagueDTO } from './league';
import { GetLeagueById, League, toLeagueResponse, toLeagues } from './league.model';
import { AdminControllerService, GetAdminResponse } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class LeagueService {
  authenticated = false;
  constructor(protected controller: AdminControllerService, private http: HttpClient) {
    controller.configuration.basePath = `${environment.apiBaseUrl}`;

  }
  // tslint:disable-next-line:typedef
  authenticate(credentials, callback) {

    const headers = new HttpHeaders(credentials ? {
      authorization: 'Basic ' + btoa(credentials.username + ':' + credentials.password)
    } : {});

    this.http.get('user', { headers }).subscribe(response => {
      if (response['name']) {
        this.authenticated = true;
      } else {
        this.authenticated = false;
      }
      return callback && callback();
    });

  }

  getById(email: string): Observable<GetAdminResponse> {
    return this.controller.getAdminByEmail({ email }).pipe(map((response: GetAdminResponse) => {
      return response ? (response) : null;
    }));
  }


}
