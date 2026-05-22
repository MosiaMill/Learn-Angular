import { Component, inject } from '@angular/core';
import { Data } from '../data';



@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  skills = inject(Data);

  skillslist = this.skills.SkillsList;
}
