const pln = new Intl.NumberFormat("pl-PL", {style: "currency", currency: "PLN"});

export function formatPrice(value) {
    return pln.format(value);
}
