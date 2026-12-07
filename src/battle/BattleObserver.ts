/** «interface» of the Observer pattern. */
export interface BattleObserver {
  update(percentage: number, stars: number): void;
}
