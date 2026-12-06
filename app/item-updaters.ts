import type { Item } from './gilded-rose';
import { decreased, increased, MIN_QUALITY } from './quality';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

export interface ItemUpdater {
  update(item: Item): void;
}

export class NormalItemUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn = item.sellIn - 1;
    item.quality = decreased(item.quality);
    if (item.sellIn < 0) {
      item.quality = decreased(item.quality);
    }
  }
}

export class AgedBrieUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn = item.sellIn - 1;
    item.quality = increased(item.quality);
    if (item.sellIn < 0) {
      item.quality = increased(item.quality);
    }
  }
}

export class BackstagePassUpdater implements ItemUpdater {
  private static readonly DOUBLE_INCREASE_DAYS = 10;
  private static readonly TRIPLE_INCREASE_DAYS = 5;

  update(item: Item): void {
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      item.quality = MIN_QUALITY;
      return;
    }
    item.quality = increased(item.quality);
    if (item.sellIn < BackstagePassUpdater.DOUBLE_INCREASE_DAYS) {
      item.quality = increased(item.quality);
    }
    if (item.sellIn < BackstagePassUpdater.TRIPLE_INCREASE_DAYS) {
      item.quality = increased(item.quality);
    }
  }
}

export class LegendaryItemUpdater implements ItemUpdater {
  update(_item: Item): void {}
}

export function updaterFor(item: Item): ItemUpdater {
  switch (item.name) {
    case SULFURAS:
      return new LegendaryItemUpdater();
    case AGED_BRIE:
      return new AgedBrieUpdater();
    case BACKSTAGE_PASSES:
      return new BackstagePassUpdater();
    default:
      return new NormalItemUpdater();
  }
}
