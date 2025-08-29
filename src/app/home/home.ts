import { Component } from '@angular/core';
import { AnimeService } from '../anime-service';
import { Router } from '@angular/router';

import { OwlOptions } from 'ngx-owl-carousel-o';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  imports: [CarouselModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
    constructor(private animeService:AnimeService,private router:Router){}
  imageUrls: any;
  topAnime : any;
  filterCriteria:string = 'bypopularity';
  recommendedList:any;
  customOptions: OwlOptions = {
    loop: true,
    margin: 10,
    nav: true,
    dots: false,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    navText: ['‹', '›'],
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 4,
      },
    },
  };
  ngOnInit(){
      this.animeService.getRecommendedList().subscribe((res) => {
      this.recommendedList = res.data;
      console.log(this.recommendedList,"recommended list");
      console.log(
        this.recommendedList[0].title
      )
      });
      this.animeService.getTopFilter(this.filterCriteria).subscribe(data=>{
        console.log(data);
        console.log('hii?')
        this.topAnime = data.data;
      })
  }
  onClick(mal_id:number){
    console.log("onclick executing")
    this.router.navigate(["/details",mal_id],)
  }
  filterHandler(filter:string){
    this.filterCriteria = filter;
    this.animeService.getTopFilter(filter).subscribe(data=>{
      if(data)
        this.topAnime=data.data;
    })
  }
}
