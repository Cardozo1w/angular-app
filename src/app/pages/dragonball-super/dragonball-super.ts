import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { DragonballCharacterAdd } from '../../components/dragonball/dragonball-character-add/dragonball-character-add';
import { DragonballService } from '../../services/dragonball-service';

@Component({
  selector: 'app-dragonball-super',
  imports: [CharacterList, DragonballCharacterAdd],
  templateUrl: './dragonball-super.html',
  styleUrl: './dragonball-super.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonballSuper {
  dragonballService = inject(DragonballService);
}
