import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import type { Character } from '../../../interfaces/index.types';

@Component({
  selector: 'app-dragonball-character-add',
  imports: [],
  templateUrl: './dragonball-character-add.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonballCharacterAdd {
  name = signal('Gohan');
  power = signal(9000);

  newCharacter = output<Character>()

  updatePower(power: string) {
    if (power === '') return;
    this.power.set(Number(power));
  }

  addCharacter(characterArg: Character) {
    this.newCharacter.emit(characterArg)
  }
}
