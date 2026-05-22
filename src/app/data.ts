import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Data {
  
  skillslist = [
    'html',
    'css',
    'javascript'

  ];

  get SkillsList(){
    return this.skillslist;}
}
