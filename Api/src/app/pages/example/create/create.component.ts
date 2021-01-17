import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Player } from 'src/app/services/players/players.model';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent implements OnInit {



  playerFormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    age: new FormControl(null, [Validators.min(0)])
  });

  constructor() { }
  player: Player;

  ngOnInit(): void {
    this.playerFormGroup.get('name').setValue('Valentin');
    this.playerFormGroup.get('age').setValue(0);
  }

  // tslint:disable-next-line: typedef
  createPlayer() {
    this.player = {
      name: this.playerFormGroup.get('name').value,
      age: this.playerFormGroup.get('age').value
    };
    console.log(this.player);

  }

}
