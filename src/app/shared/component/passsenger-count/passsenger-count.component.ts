import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-passsenger-count',
  templateUrl: './passsenger-count.component.html',
  styleUrls: ['./passsenger-count.component.scss']
}) 

export class PasssengerCountComponent implements OnInit {
  @Input() totalCount !: number
  @Input() CheckInCount !: number
  constructor() { }

  ngOnInit(): void {
  }

}