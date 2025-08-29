import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

let url = "https://api.jikan.moe/v4"
@Injectable({
  providedIn: 'root'
})
export class AnimeService {
    constructor(private http:HttpClient){}
    getAnimeById(integer:number){
        return this.http.get<any>(url + `/anime/${integer}`);
    }
    getTopAnime(){
        return this.http.get<any>(url+'/top/anime');
    }
    getAnimeSearch(name:string){
        return this.http.get<any>(url+'/anime?limit=5&q='+name)
    }
    getRecommendedList(){
        return this.http.get<any>(url+'/top/anime')
    }
    getTopFilter(filter:string){
        return this.http.get<any>(url+'/top/anime?filter='+filter);
    }
}
