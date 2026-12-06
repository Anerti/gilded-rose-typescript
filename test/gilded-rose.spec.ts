import { Item, GildedRose } from '@/gilded-rose';

const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

function updatedItem(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

describe('Gilded Rose', () => {
  it('lowers sellIn and quality of a normal item by one each day', () => {
    const item = updatedItem('+5 Dexterity Vest', 10, 20);

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('degrades a normal item twice as fast after the sell date', () => {
    const item = updatedItem('+5 Dexterity Vest', 0, 20);

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  it('never makes quality negative', () => {
    expect(updatedItem('+5 Dexterity Vest', 5, 0).quality).toBe(0);
    expect(updatedItem('+5 Dexterity Vest', 0, 1).quality).toBe(0);
  });

  it('increases the quality of Aged Brie over time', () => {
    const item = updatedItem('Aged Brie', 2, 0);

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(1);
  });

  it('increases Aged Brie twice as fast after the sell date', () => {
    expect(updatedItem('Aged Brie', 0, 10).quality).toBe(12);
  });

  it('never raises quality above fifty', () => {
    expect(updatedItem('Aged Brie', 5, 50).quality).toBe(50);
    expect(updatedItem('Aged Brie', 0, 49).quality).toBe(50);
    expect(updatedItem(BACKSTAGE_PASSES, 5, 49).quality).toBe(50);
  });

  it('never changes Sulfuras', () => {
    const item = updatedItem('Sulfuras, Hand of Ragnaros', 0, 80);

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(80);
    expect(updatedItem('Sulfuras, Hand of Ragnaros', -1, 80).quality).toBe(80);
  });

  it('increases backstage passes by one when the concert is far', () => {
    const item = updatedItem(BACKSTAGE_PASSES, 15, 20);

    expect(item.sellIn).toBe(14);
    expect(item.quality).toBe(21);
  });

  it('increases backstage passes by two ten days or less before the concert', () => {
    expect(updatedItem(BACKSTAGE_PASSES, 10, 20).quality).toBe(22);
    expect(updatedItem(BACKSTAGE_PASSES, 6, 20).quality).toBe(22);
  });

  it('increases backstage passes by three five days or less before the concert', () => {
    expect(updatedItem(BACKSTAGE_PASSES, 5, 20).quality).toBe(23);
    expect(updatedItem(BACKSTAGE_PASSES, 1, 20).quality).toBe(23);
  });

  it('drops backstage passes to zero after the concert', () => {
    expect(updatedItem(BACKSTAGE_PASSES, 0, 20).quality).toBe(0);
  });

  it('degrades a conjured item twice as fast as a normal item', () => {
    const item = updatedItem('Conjured Mana Cake', 3, 6);

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(4);
  });

  it('degrades a conjured item by four after the sell date', () => {
    expect(updatedItem('Conjured Mana Cake', 0, 10).quality).toBe(6);
  });

  it('never makes the quality of a conjured item negative', () => {
    expect(updatedItem('Conjured Mana Cake', 3, 1).quality).toBe(0);
    expect(updatedItem('Conjured Mana Cake', 0, 3).quality).toBe(0);
  });

  it('updates every item of the inventory and returns them', () => {
    const items = [new Item('+5 Dexterity Vest', 10, 20), new Item('Aged Brie', 2, 0)];

    const updated = new GildedRose(items).updateQuality();

    expect(updated).toBe(items);
    expect(items[0].quality).toBe(19);
    expect(items[1].quality).toBe(1);
  });
});
