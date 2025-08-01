import { Component, OnInit } from '@angular/core';
import { FruitService } from '../fruit.service';
import { Fruit } from '../fruit';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent  implements OnInit{

 allFruitData:Fruit[]=[];

  constructor(private fruitService:FruitService,private router:Router){}

   ngOnInit(): void {
     
    this.fruitService.getALL().subscribe((data)=>{

        this.allFruitData=data;
    });
   }

   deleteItem(id:number){
      
    console.log(id);

    this.fruitService.delete(id).subscribe({

     next:(data)=>{
      
       this.allFruitData=this.allFruitData.filter(data=>data.id!=id);

       this.router.navigate(['/fruit/home']);
     },
     error:(err)=>{
       
      console.log(err);
     }


    });
   }

}
