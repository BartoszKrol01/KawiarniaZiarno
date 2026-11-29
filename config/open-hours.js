const MINUTES_IN_HOUR = 60;

const OPENING_MIN = 10 * MINUTES_IN_HOUR;
const CLOSING_MIN = 21 * MINUTES_IN_HOUR;

export const MIN_RESERVATION_TIME_AHEAD = 1;

export const openHours = [
    {days: "Poniedziałek - piątek", from: parseToTime(OPENING_MIN), to: parseToTime(CLOSING_MIN)},
    {days: "Sobota - niedziela", from: parseToTime(OPENING_MIN), to: parseToTime(CLOSING_MIN)},
];

export function openHoursIntervals(intervalMin) {
    const result = [];
    for (let i = OPENING_MIN; i <= CLOSING_MIN; i+=intervalMin)
        result.push(parseToTime(i));
    return result;
}

function parseToTime(minutesSinceMidnight) {
    const wholeHour = Math.floor(minutesSinceMidnight / 60);
    const minutes = minutesSinceMidnight % 60;
    return `${String(wholeHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}