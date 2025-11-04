import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product, ProductService } from 'src/app/services/product.service';






@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {


  constructor(
   private router: Router,
   private productService: ProductService
  ) {}

  products: Product[]= [];
  ngOnInit(): void{
  this.productService.getProducts().subscribe((value)=> {
     this.products =value;
  })
  }

  deleteProduct(arg0: any){
    this.productService.deleteProduct(arg0).subscribe(()=>{
      this.ngOnInit();
    });

  }


//   goToDetails(id: number) {
//   this.router.navigate(['/details', id]);
// }
}
