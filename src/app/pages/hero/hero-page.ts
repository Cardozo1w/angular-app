import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal, WritableSignal } from "@angular/core";

const defaultHero = {
    name: "Ironman",
    age: 45
}

@Component({
    templateUrl: "./hero-page.html",
    imports: [UpperCasePipe]
})
export class HeroPageComponent {
    name: WritableSignal<string> = signal(defaultHero.name);
    age: WritableSignal<number> = signal(defaultHero.age);

   heroDescription = computed(()=>{
        return `${ this.name() } - ${ this.age() }`;
   })

    changeHero(){
        this.name.set("Spiderman")
        this.age.set(22)
    }

    resetForm(){
        this.name.set(defaultHero.name)
        this.age.set(defaultHero.age)
    }

    changeAge(){
        this.age.set(60)
    }
}
