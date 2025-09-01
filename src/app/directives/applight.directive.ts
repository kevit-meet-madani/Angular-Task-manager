import { Directive, ElementRef, Input, OnInit } from '@angular/core';


@Directive({
  selector: '[appApplight]'
})
export class ApplightDirective implements OnInit{

  constructor(private el : ElementRef) { }

  @Input('appApplight') status!: string;

  ngOnInit(){
     if(this.status === "Completed"){
        this.el.nativeElement.style.backgroundColor = "Red";
        this.el.nativeElement.style.color = "white";
        this.el.nativeElement.style.fontWeight = "bold"
     }
  }

}
