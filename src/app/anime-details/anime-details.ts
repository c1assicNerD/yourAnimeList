import { Component } from '@angular/core';
import { AnimeService } from '../anime-service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import {YouTubePlayerModule} from '@angular/youtube-player'
@Component({
  selector: 'app-anime-details',
  imports: [DecimalPipe,YouTubePlayerModule],
  templateUrl: './anime-details.html',
  styleUrl: './anime-details.css'
})
export class AnimeDetails {
  constructor (private animeService:AnimeService,private router:Router,private activatedRoute:ActivatedRoute){
     
  }
 
  detail:any;
  trailerId?:string;
    ngOnInit(){

        this.activatedRoute.params.subscribe(params=>{
          const id = +params.id;
          this.loadAnime(id);
        })
    }
    loadAnime(id:number){
      this.animeService.getAnimeById(id).subscribe(data=>{
        
        this.detail = data.data;
        this.trailerId = this.detail.trailer.youtube_id;
        console.log(this.detail);
      })
    }
}
//console.log('Current Navigation:', this.router.getCurrentNavigation());
    //const navigation = this.router.getCurrentNavigation();
    //this.product = navigation?.extras.state;