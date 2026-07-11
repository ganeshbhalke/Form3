import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(
    private snack:MatSnackBar
  ) { }


  opensnackBar(msg:string){
    this.snack.open(msg,'Close',{
      horizontalPosition:'center',
      verticalPosition:'top',
      duration:3000
    })
  }

}
