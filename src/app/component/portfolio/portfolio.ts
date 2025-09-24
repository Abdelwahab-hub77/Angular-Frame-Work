import { Component } from '@angular/core';
import { Underline } from "../underline/underline";

@Component({
  selector: 'app-portfolio',
  imports: [Underline],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {

  isLightBox:boolean=true;
  selectedImageUrl: string = '';
  selectedImageAltText: string = '';

  imgArr: { imgUrl: string, imgAlt: string }[] = [
  
      {
      imgUrl: '/img/1.jpg',
      imgAlt: 'Minimalist desk clock '
    }
    ,
      {
      imgUrl: '/img/2.jpg',
      imgAlt: 'Modern silver wristwatch '
    }
    ,
      {
      imgUrl: '/img/3.jpg',
      imgAlt: 'business cards '
    }
    ,
      {
      imgUrl: '/img/4.jpg',
      imgAlt: 'Beige sports shoes '
    }
    ,
      {
      imgUrl: '/img/5.jpg',
      imgAlt: 'white business cards  '
    },
         {
      imgUrl: '/img/6.jpg',
      imgAlt: 'Two small, rectangular audio devices'
    }
  ];



  closeLightBox():void{
    this.isLightBox=!this.isLightBox
  }

   stopPropagation(event: MouseEvent): void {
    event.stopPropagation(); 
  }
  openLightBox( imgUrl: string, imgAlt: string):void
  {
    this.selectedImageUrl=imgUrl;
    this.selectedImageAltText=imgAlt
  }
}
