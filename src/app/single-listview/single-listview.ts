import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-single-listview',
  imports: [CommonModule],
  templateUrl: './single-listview.html',
  styleUrl: './single-listview.css',
})
export class SingleListview {
  product: any ={};

  constructor(
    private route:ActivatedRoute,
    private api:Apiservice,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(){
    this.route.paramMap.subscribe(params=>{
      const id=params.get("id");

      if(id){
        this.api.getSingleProducts(id).subscribe((res:any)=>{
          this.product=res;
          console.log("PRODUCT LOADED:",res);
          this.cdr.detectChanges();
        });
      }
    });
  }
}
