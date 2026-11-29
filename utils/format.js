const pln = new Intl.NumberFormat("pl-PL", {style: "currency", currency: "PLN"});

export function formatPrice(value) {
    return pln.format(value);
}

const plural = new Intl.PluralRules("pl-PL");
const peopleForms = {one: "osoba", few: "osoby", many: "osób", other: "osoby"};

export function formatPeople(count) {
    return `${count} ${peopleForms[plural.select(Number(count))]}`;
}
