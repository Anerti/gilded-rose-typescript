import type { Item } from './gilded-rose';
import { decreased, increased, MIN_QUALITY } from './quality';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED_PREFIX = 'Conjured';
const NORMAL_QUALITY_LOSS_PER_DAY = 1;
const CONJURED_QUALITY_LOSS_PER_DAY = 2 * NORMAL_QUALITY_LOSS_PER_DAY;

export interface ItemUpdater {
  update(item: Item): void;
}

export class DegradingItemUpdater implements ItemUpdater {
  constructor(private readonly qualityLossPerDay: number) {}

  update(item: Item): void {
    item.sellIn = item.sellIn - 1;
    const qualityLoss = item.sellIn < 0 ? 2 * this.qualityLossPerDay : this.qualityLossPerDay;
    item.quality = decreased(item.quality, qualityLoss);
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
  if (item.name === SULFURAS) {
    return new LegendaryItemUpdater();
  }
  if (item.name === AGED_BRIE) {
    return new AgedBrieUpdater();
  }
  if (item.name === BACKSTAGE_PASSES) {
    return new BackstagePassUpdater();
  }
  if (item.name.startsWith(CONJURED_PREFIX)) {
    return new DegradingItemUpdater(CONJURED_QUALITY_LOSS_PER_DAY);
  }
  return new DegradingItemUpdater(NORMAL_QUALITY_LOSS_PER_DAY);
}
