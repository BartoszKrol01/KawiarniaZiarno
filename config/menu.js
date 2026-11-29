export const menu = {
    espresso: {key: 'espresso', base_price: 8, label: 'Espresso', extra: false},
    americano: {key: 'americano', base_price: 10, label: 'Americano', extra: false},
    cappuccino: {key: 'cappuccino', base_price: 12, label: 'Cappuccino', extra: false},
    latte: {key: 'latte', base_price: 13, label: 'Latte', extra: false},
    tea: {key: 'tea', base_price: 9, label: 'Herbata', extra: false},
    syrup: {key: 'syrup', base_price: 2, label: 'Syrop', extra: true},
    vegan_milk: {key:'vegan_milk', base_price: 2.5, label: 'Mleko roślinne', extra: true},
    extra_espresso: {key:'extra_espresso', base_price: 3, label: 'Dodatkowe espresso', extra: true}
}

export const sizes = {
    s: {key: 's', label: 'S (mały)', multiplier: 1},
    m: {key: 'm', label: 'M (średni)', multiplier: 1.3},
    l: {key: 'l', label: 'L (Duży)', multiplier: 1.5}
}

export const MORNING_DISCOUNT = {until: '11:00', percent: 15};
export const CODE_DISCOUNT = {percent: 10};
