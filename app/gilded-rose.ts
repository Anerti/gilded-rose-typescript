export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const MAX_QUALITY = 50;
const MIN_QUALITY = 0;
const BACKSTAGE_FIRST_INCREASE_THRESHOLD = 11;
const BACKSTAGE_SECOND_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name !== AGED_BRIE && item.name !== BACKSTAGE_PASSES) {
      if (item.name !== SULFURAS) {
        this.decreaseQuality(item);
      }
    } else {
      if (item.quality < MAX_QUALITY) {
        this.increaseQuality(item);
        if (item.name === BACKSTAGE_PASSES) {
          if (item.sellIn < BACKSTAGE_FIRST_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
          if (item.sellIn < BACKSTAGE_SECOND_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
        }
      }
    }
    if (item.name !== SULFURAS) {
      item.sellIn = item.sellIn - 1;
    }
    if (item.sellIn < 0) {
      if (item.name === AGED_BRIE) {
        this.increaseQuality(item);
      } else if (item.name === BACKSTAGE_PASSES) {
        item.quality = MIN_QUALITY;
      } else if (item.name !== SULFURAS) {
        this.decreaseQuality(item);
      }
    }
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
