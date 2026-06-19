import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { restUrl } from 'src/restUTL';


export interface ApiResponse {
  isSuccessStatusCode: boolean;
  pdfByte: string | null;
  statusCode: string;
  message: string;
  content: any;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) { }

  public apiUrl: restUrl = new restUrl();


  async connectApi(method: string, endpoint: string, data?: any): Promise<any> {
    const url = this.apiUrl.baseUrl + endpoint;

    switch (method.toUpperCase()) {
      case 'GET':
        return await firstValueFrom(this.http.get(url));//not this way i want toPromise way
      case 'POST':
        return await firstValueFrom(this.http.post(url, data));
      case 'PUT':
        return await firstValueFrom(this.http.put(url, data));
      case 'DELETE':
        return await firstValueFrom(this.http.delete(url));
      default:
        throw new Error('Invalid HTTP method');
    }
  }

  async callApiAsync(method: string, endpoint: string, data?: any): Promise<ApiResponse> {
    try {
      const url = this.apiUrl.baseUrl + endpoint;

      switch (method.toUpperCase()) {
        case 'GET': {
          const result = await this.http.get<ApiResponse>(url).toPromise();
          console.log("GET Response", result);
          if (!result) {
            throw new Error('No response received from server');
          }

          return result;
        }


        case 'POST': {
          const result = await this.http.post<ApiResponse>(url, data).toPromise();
          console.log("POST Response", result);

          if (!result) {
            throw new Error('No response received from server');
          }

          return result;
        }

        case 'PUT': {
          const result = await this.http.put<ApiResponse>(url, data).toPromise();
          console.log("PUT Response", result);

          if (!result) {
            throw new Error('No response received from server');
          }

          return result;
        }
     
        case 'PATCH': {
          const result = await this.http.patch<ApiResponse>(url, data).toPromise();
          console.log("PUT Response", result);

          if (!result) {
            throw new Error('No response received from server');
          }

          return result;
        }

        case 'DELETE': {
          const result = await this.http.delete<ApiResponse>(url).toPromise();
          console.log("DELETE Response", result);

          if (!result) {
            throw new Error('No response received from server');
          }

          return result;
        }

        default:
          throw new Error('Invalid HTTP method');
      }

    } catch (error: any) {
      console.error('API Error:', error);
      console.error('Status Code:', error.status);
      console.error('Server Response:', error.error);

      // if (error.error) {
      //   return {
      //     isSuccessStatusCode: error.error.isSuccessStatusCode,
      //     pdfByte: error.error.pdfByte,
      //     statusCode: error.error.statusCode,
      //     message: error.error.message,
      //     content: error.error.content
      //   } as ApiResponse;
      // }

      return {
        isSuccessStatusCode: false,
        pdfByte: null,
        statusCode: 'F',
        message: error?.error?.message || error?.message || 'An unexpected error occurred',
        content: null
      };
    }
  }


  async callApiWithCredAsync(method: string, endpoint: string, data?: any, withCredentials?: boolean): Promise<ApiResponse> {
    try {
      const url = this.apiUrl.baseUrl + endpoint;

      const result = await this.http.post<ApiResponse>(url, data,
        {
          withCredentials: withCredentials // sends HttpOnly cookie// true for refreshToken
        }).toPromise();
      console.log("POST Response", result);

      if (!result) {
        throw new Error('No response received from server');
      }

      return result;

    } catch (error: any) {
      console.error('API Error:', error);
      console.error('Status Code:', error.status);
      console.error('Server Response:', error.error);

      return {
        isSuccessStatusCode: false,
        pdfByte: null,
        statusCode: 'F',
        message: error?.error?.message || error?.message || 'An unexpected error occurred',
        content: null
      };
    }
  }

  // async getBindings() {
  //   const requestObj = {
  //     P_INPUT: '',
  //     P_TYPE: ''
  //   };

  //   try {
  //    const response = await this.apiService.callApi('POST', 'PKG_QUOTATION/SP_GET_BINDINGS', requestObj);

  //     console.log('API Response:', response);

  //   } catch (error) {
  //     console.error('Error:', error);
  //   }
  // }

}
