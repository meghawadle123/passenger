import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipassenger } from '../../consts/passenger';
import { PassService } from '../../service/pass.service';
import { SnackBarService } from '../../service/snackbar.service';
import { GetConfirmComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-passsenger-card',
  templateUrl: './passsenger-card.component.html',
  styleUrls: ['./passsenger-card.component.scss']
})

export class PasssengerCardComponent implements OnInit {
@Input()  passObj !: Ipassenger
isInEditMode : boolean = false
  @Output() emitCheckedInflag: EventEmitter<boolean> = new EventEmitter<boolean>()
  @ViewChild('fullName') fullName !: ElementRef

  constructor(
      private _passService: PassService,
    private _snackBar: SnackBarService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
     let fullNameVal = this.fullName.nativeElement.value

    if (fullNameVal.length > 0) {
      this.passObj.fullname = this.fullName.nativeElement.value
      console.log(this.passObj);

      this._passService.updatedPassenger(this.passObj)
        .subscribe({
          next: res => {
            this._snackBar.openSnackBar(res.msg)
            this.isInEditMode = false
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg)
          }
        })
    }

  }

  onRemove(id:number){
    
    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the passenger with id ${id} ?`
    let matR = this._matDialog.open(GetConfirmComponent, config)
    matR.afterClosed().subscribe(confirm => {
      if (confirm) {
        this._passService.removePassenger(id)
          .subscribe({
            next: res => {
              this._snackBar.openSnackBar(res.msg)
              if (this.passObj.checkedIn) {
                this.emitCheckedInflag.emit(true)
              }
            },
            error: err => {
              this._snackBar.openSnackBar(err.msg)
            }
          })
      }
    })
  }

  }