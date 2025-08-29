import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AnimeService } from './anime-service';
import { AnimeDetails } from './anime-details/anime-details';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AnimeDetails, RouterLink,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
	constructor(private animeService:AnimeService,private router:Router){}
    searchResults?:any[];
	
	inputValue?:string;
	debounceTimer:any;
	displayTrigger:Boolean = false;
	inputHandler(event:Event){
		let target = event.target as HTMLInputElement;
		this.inputValue  = target.value.replace(' ','+');
		clearTimeout(this.debounceTimer);
		if(this.inputValue==''){
			this.displayTrigger = false;
			return;
		}
		this.debounceTimer = setTimeout(()=>{
			if(this.inputValue)
				this.animeService.getAnimeSearch(this.inputValue).subscribe(data=>{
					this.searchResults = data.data;
					console.log('search happened');
					console.log(this.searchResults)
					this.displayTrigger = true;
				})
		},500)
	}
	searchHandler(mal_id:number){
		console.log('search handler running')
		console.log('selecting id ',mal_id)
		this.router.navigate(['/details',mal_id])
		//.then(success=>{
		//	console.log('hello?')
		//	if(success)
		//		this.displayTrigger = false;
		//});
	}
}
