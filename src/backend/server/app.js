var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
require('dotenv').config();
const { ensureSignedIn } = require('./middleware/authentication');
const { getUserGroups } = require('./middleware/authorization');
const documentStorageRouter = require('./routes/documentStorage');
const uploadRouter = require('./routes/upload'); // <-- Add this line

var app = express();

// Variables for Okta integration
var session = require('express-session');
var passport = require('passport');
var { Strategy } = require('passport-openidconnect');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

// .env configurations
require('dotenv').config();
const PORT = process.env.PORT || 5000;
const OKTA_DOMAIN = process.env.OKTA_DOMAIN;
const OKTA_CLIENT_ID = process.env.OKTA_CLIENT_ID;
const OKTA_CLIENT_SECRET = process.env.OKTA_CLIENT_SECRET;

app.use(express.static(path.join(__dirname, 'public')));

// Okta implementation
app.use(session({
    secret: 'CanYouLookTheOtherWay',
    resave: false,
    saveUninitialized: true,
    cookie: { httpOnly: true }
}));

app.use(passport.initialize());
app.use(passport.session());

// set up passport
passport.use('oidc', new Strategy({
    issuer: `https://${OKTA_DOMAIN}`,
    authorizationURL: `https://${OKTA_DOMAIN}/oauth2/v1/authorize`,
    tokenURL: `https://${OKTA_DOMAIN}/oauth2/v1/token`,
    userInfoURL: `https://${OKTA_DOMAIN}/oauth2/v1/userinfo`,
    clientID: `${OKTA_CLIENT_ID}`,
    clientSecret: `${OKTA_CLIENT_SECRET}`,
    callbackURL: `http://localhost:${PORT}/authorization-code/callback`,
    scope: 'openid profile groups'
}, (issuer, profile, done) => {
    console.log(profile)
    return done(null, profile);
}));

passport.serializeUser((user, next) => {
    next(null, user);
});

passport.deserializeUser((obj, next) => {
    next(null, obj);
});

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/documents', documentStorageRouter);
app.use('/upload', uploadRouter); // <-- Add this line

app.get('/api/auth/status', async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.json({ authenticated: false });
    }
    try {
        const userId = req.user.id;
        const groups = await getUserGroups(userId);
        console.log(groups)
        res.json({ authenticated: true, userId, groups });
    } catch (err) {
        next(err);
    }
});

// Okta signin/signout logic
app.use('/signin', passport.authenticate('oidc'));

app.post('/signout', (req, res) => {
    req.logout(err => {
        if (err) { return next(err); }
        let params = {
            id_token_hint: '',
            post_signout_redirect_uri: 'http://localhost:3000/'
        }
        res.redirect('/');
        req.session.destroy();
    });
});

app.use('/authorization-code/callback',
    passport.authenticate('oidc', { failureMessage: true, failWithError: true }),
    (req, res) => {
        res.redirect('http://localhost:3000/upload');
    }
);

app.listen(PORT, () =>
    console.log(`🚀 Server listening on http://localhost:${PORT}`)
);

module.exports = app;