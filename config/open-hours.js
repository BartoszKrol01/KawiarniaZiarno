const MINUTES_IN_HOUR = 60;

let _10_AM_MIN = 10 * MINUTES_IN_HOUR;
let _9_PM_MIN = 21 * MINUTES_IN_HOUR;

export const MIN_RESERVATION_TIME_AHEAD = 1;

export const openHours = [
    {days: "Poniedziałek - piątek", from: parseToTime(_10_AM_MIN), to: parseToTime(_9_PM_MIN)},
    {days: "Sobota - niedziela", from: parseToTime(_10_AM_MIN), to: parseToTime(_9_PM_MIN)},
];

export function openHoursIntervals(intervalMin) {
    let result = []
    for (let i = _10_AM_MIN; i <= _9_PM_MIN; i+=intervalMin)
        result.push(parseToTime(i));
    return result;
}

function parseToTime(minutesSinceMidnight) {
    let wholeHour = Math.floor(minutesSinceMidnight / 60);
    let minutes = minutesSinceMidnight % 60;
    return `${String(wholeHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}