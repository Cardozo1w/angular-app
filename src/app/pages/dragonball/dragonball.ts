import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball.html',
  styleUrl: './dragonball.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dragonball {
  name = signal('');
  power = signal(0);

  updatePower(power: string) {
    if (power === '') return;
    this.power.set(Number(power));
  }

  characters = signal<Character[]>([
    {
      id: 1,
      name: 'Goku',
      power: 9001,
    },
    // {
    //   id: 2,
    //   name: 'Vegeta',
    //   power: 8000,
    // },
    // {
    //   id: 3,
    //   name: 'Piccolo',
    //   power: 3000,
    // },
  ]);

  addCharacter(characterArg: Character) {
    this.characters.update((character) => [...character, characterArg]);
  }
}
