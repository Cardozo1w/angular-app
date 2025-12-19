import { ChangeDetectionStrategy, Component, signal, WritableSignal } from "@angular/core";

const DEFAULT_COUNTER: number = 10;

@Component({
    templateUrl: "./counter-page.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterPageComponent {
    counter: number = DEFAULT_COUNTER;
    counterSignal:WritableSignal<number> = signal(DEFAULT_COUNTER);

    increaseBy(value: number): void {
        this.counterSignal.update(current => current + value);
    }

    decreaseBy(value: number): void {
        if(this.counterSignal() - value < 0) return;
        this.counterSignal.update(current => current - value);
    }

    reset(): void {
        // this.counter = DEFAULT_COUNTER;
        this.counterSignal.set(DEFAULT_COUNTER);
    }
}