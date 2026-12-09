import express from 'express';
import path from 'node:path';

import {openHours} from "./config/open-hours.js";
import {links} from "./config/links.js";
import {formatPeople, formatPrice} from "./utils/format.js";
import {middlewareLogger} from "./logger/logger.js";
import reservationRoutes from "./routes/reservation-routes.js";
import orderRoutes from "./routes/takeaway-routes.js";
import apiRoutes from "./routes/api-routes.js";
import {errorHandler, handleNotFound} from "./errors/error-handler.js";

const app = express();
app.use(express.urlencoded({extended: false}));//todo: remove
app.use(express.json());
app.use(middlewareLogger);
app.use(express.static(path.join(import.meta.dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));

app.use("/reservation", reservationRoutes);
app.use('/order', orderRoutes);
app.use('/api', apiRoutes)

app.locals.links = links;
app.locals.formatPrice = formatPrice;
app.locals.formatPeople = formatPeople;

app.get(links.start.href, (req, res) => {
    res.render('index', {openHours});
});

app.get(links.contract.href, (req, res) => {
    res.render('contract', {});
});

app.use(handleNotFound);
app.use(errorHandler);

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

//todo: refactor links
//todo: open hours dependent on day of the week
//todo: openHoursIntervals should cut unreachable hours (1h for reservation, 15min for takeaway
//todo: takeaway-confirmation should use img instead of icon
//todo: forms should use img cross instead of icon
//todo: restyle contract link
//todo: handle 404