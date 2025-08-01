import { Component } from '@angular/core';
import { FruitService } from '../fruit.service';
import { Fruit } from '../fruit';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create',
  imports: [FormsModule,RouterLink],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent {
  
  formData:Fruit={

    
    name:'',
    quantity:0,
    price:0

  }
  
  constructor(private fruitService:FruitService,private router:Router){}

  createFruit(){

    this.fruitService.create(this.formData).subscribe({
      next:(data)=>{
        console.log(data);
         this.router.navigate(['/fruit/home']);
      },
      error:(err)=>{
         console.log(err);
      }
    })
  }
}
