import { Component } from '@angular/core';
import { Aside } from '../aside/aside';
import { Catalogue } from '../catalogue/catalogue';

@Component({
  selector: 'app-body',
  imports: [Aside, Catalogue],
  templateUrl: './body.html',
  styleUrl: './body.scss',
})
export class Body {

}
