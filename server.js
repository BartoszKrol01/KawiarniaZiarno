import express from 'express';
import path from 'node:path';

import {openHours, openHours30MinInterval} from "./config/open-hours.js";
import {links} from "./config/links.js";
import {validateReservation} from "./services/reservation-service.js";

const app = express();
app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(import.meta.dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(path.join(import.meta.dirname, 'views')));

app.locals.links = links;
app.locals.openHours = openHours;

app.get(links.start.href, (req, res) => {
    res.render('index', {});
});

app.get(links.res.href, (req, res) => {
    res.render('reservation', {hourSlots: openHours30MinInterval(), errors: {}, values: {}});
});

app.get(links.res_list.href, (req, res) => {
    res.render('reservation-list', {});
});

app.get(links.takeaway.href, (req, res) => {
    res.render('takeaway', {});
});

app.get(links.contract.href, (req, res) => {
    res.render('contract', {});
});

app.post(links.res.href, (req, res) => {
    const errors = validateReservation(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('reservation',
            {hourSlots: openHours30MinInterval(), errors, values: req.body});

    res.redirect(links.res_list.href)
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

//todo: README.md
//todo: dorobić do head partial style