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
const BACKSTAGE_DOUBLE_INCREASE_DAYS = 10;
const BACKSTAGE_TRIPLE_INCREASE_DAYS = 5;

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
    switch (item.name) {
      case SULFURAS:
        return;
      case AGED_BRIE:
        return this.updateAgedBrie(item);
      case BACKSTAGE_PASSES:
        return this.updateBackstagePasses(item);
      default:
        return this.updateNormalItem(item);
    }
  }

  private updateNormalItem(item: Item): void {
    item.sellIn = item.sellIn - 1;
    this.decreaseQuality(item);
    if (this.isExpired(item)) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item): void {
    item.sellIn = item.sellIn - 1;
    this.increaseQuality(item);
    if (this.isExpired(item)) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePasses(item: Item): void {
    item.sellIn = item.sellIn - 1;
    if (this.isExpired(item)) {
      item.quality = MIN_QUALITY;
      return;
    }
    this.increaseQuality(item);
    if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_DAYS) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_DAYS) {
      this.increaseQuality(item);
    }
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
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
