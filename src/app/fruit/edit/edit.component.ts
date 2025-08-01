import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FruitService } from '../fruit.service';
import { Fruit } from '../fruit';

@Component({
  selector: 'app-edit',
  imports: [FormsModule,RouterLink],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent implements OnInit{

  constructor(private route:ActivatedRoute,private fruitService:FruitService,private  routers:Router){}

  formData:Fruit={

    id:0,
    name:'',
    quantity:0,
    price:0
  }
   id:any;
  ngOnInit(): void {
    
    this.id=this.route.snapshot.paramMap.get('id');
    this.getById(this.id);
    console.log(this.id);
  }

     getById(id:any){
    
      this.fruitService.edit(id).subscribe((data)=>{

       this.formData=data;

      })

     }

     onUpdate(){
      
      this.fruitService.update(this.formData).subscribe({
      
        next:(data)=>{
          console.log(data,"From Update")
          this.routers.navigate(['/fruit/home']);
        },
        error:(err)=>{

          console.log(err);
        }

      })

     }
}
