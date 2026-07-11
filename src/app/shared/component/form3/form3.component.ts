import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { EmailValidator, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from '../../const/validationpattern';
import { EmpIdValidator } from '../../valiadation/validator';
import { COUNTRIES_META_DATA, STATES } from '../../const/Country';
import { ICountry, ISTATES } from '../../modules/user';
import { flatMap } from 'rxjs';
import { SnackBarService } from '../../service/snack-bar.service';
// import { log } from 'console';

@Component({
  selector: 'app-form3',
  templateUrl: './form3.component.html',
  styleUrls: ['./form3.component.scss']
})
export class Form3Component implements OnInit {

UserForm!:FormGroup

  constructor(
    private SnackBar:SnackBarService
  ) { }
  StateArr:ISTATES[]=STATES
CountryArr:ICountry[]=COUNTRIES_META_DATA
genderArr=["male","female","other"]

  ngOnInit(): void {
     this.UserForm=new FormGroup({
      UserName:new FormControl(null,[Validators.required, Validators.minLength(15),Validators.maxLength(20),Validators.pattern(CustomRegex.username)]),
      email:new FormControl(null, [Validators.required,Validators.pattern(CustomRegex.email)]),
      empId:new FormControl(null,[Validators.required,EmpIdValidator.isEmpIdValid]),
      gender:new FormControl("male"),
     
      CurrentAddress:new FormGroup({
        country:new FormControl("India",[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required,Validators.minLength(5),Validators.maxLength(10),Validators.pattern(CustomRegex.city)]),
        pincode:new FormControl(null,[Validators.required,Validators.minLength(6)]),
      }),
       ParamnentAddress:new FormGroup({
        country:new FormControl("India",[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required]),
        pincode:new FormControl(null,[Validators.required,Validators.minLength(6)]),
      }),
      isAddSame:new FormControl({value:false , disabled:false})

     })

  }


  get f(){
    return this.UserForm.controls
  }

  get UserName(){
    return this.UserForm.get("UserName") as FormControl
  }

onSubEve(){
console.log(this.UserForm.getRawValue());

this.UserForm.enable()
this.UserForm.reset()

this.SnackBar.opensnackBar(`The Form is Submited Successfully!!!`)

}

AdddataSame(isAddSame:boolean) :void{

const current=this.UserForm.get('CurrentAddress') as FormGroup
const paramnent=this.UserForm.get('ParamnentAddress') as FormGroup

if(isAddSame){
  paramnent.patchValue(current.getRawValue())
  paramnent.disable()
}else{
  paramnent.enable()

  paramnent.reset()
  
  paramnent.patchValue({
    country:'India'
  });
}
}

}
