export const orderStatus = {
    accepted: {key: 'accepted', label: 'Przyjęte', next: 'preparing', ordinal: 1, header: 'Zamówienie przyjęte'},
    preparing: {key: 'preparing', label: 'W przygotowaniu', next: 'ready', ordinal: 2, header: 'Barista przygotowuje twoją kawę'},
    ready: {key: 'ready', label: 'Gotowe do odbioru', ordinal: 3, header: 'Gotowe do odbioru!'},
}

export const UPDATE_ORDER_STATUS_PROBABILITY = 0.2;
export const UPDATE_ORDER_STATUS_TIME_INTERVAL = 5000;