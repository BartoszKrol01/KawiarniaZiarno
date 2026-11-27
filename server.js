import express from 'express';
import path from 'node:path';

import {openHours} from "./config/open-hours.js";
import {links} from "./config/links.js";
import reservationRoutes from "./routes/reservation-routes.js";
import takeawayRoutes from "./routes/takeaway-routes.js";

const app = express();
app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(import.meta.dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(path.join(import.meta.dirname, 'views')));

app.use("/reservation", reservationRoutes);
app.use('/takeaway', takeawayRoutes);

app.locals.links = links;
app.locals.openHours = openHours;

app.get(links.start.href, (req, res) => {
    res.render('index', {});
});

app.get(links.contract.href, (req, res) => {
    res.render('contract', {});
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

//todo: README.md
//todo: refactor links
//todo: open hours dependent on day of the week
//todo: openHoursIntervals should cut unreachable hours (1h for reservation, 15min for takeaway
//todo: takeaway-confirmation should use img instead of icon
//todo: forms should use img cross instead of icon
//todo: restyle contract link