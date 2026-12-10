export const menu = {
    espresso: {key: 'espresso', basePrice: 8, label: 'Espresso', extra: false},
    americano: {key: 'americano', basePrice: 10, label: 'Americano', extra: false},
    cappuccino: {key: 'cappuccino', basePrice: 12, label: 'Cappuccino', extra: false},
    latte: {key: 'latte', basePrice: 13, label: 'Latte', extra: false},
    tea: {key: 'tea', basePrice: 9, label: 'Herbata', extra: false},
    syrup: {key: 'syrup', basePrice: 2, label: 'Syrop', extra: true},
    veganMilk: {key: 'veganMilk', basePrice: 2.5, label: 'Mleko roślinne', extra: true},
    extraEspresso: {key: 'extraEspresso', basePrice: 3, label: 'Dodatkowe espresso', extra: true}
}

export const sizes = {
    s: {key: 's', label: 'S (mały)', multiplier: 1},
    m: {key: 'm', label: 'M (średni)', multiplier: 1.3, default: true},
    l: {key: 'l', label: 'L (duży)', multiplier: 1.6},
}

export const MORNING_DISCOUNT = {until: '11:00', percent: 15};
export const CODE_DISCOUNT = {percent: 10};
