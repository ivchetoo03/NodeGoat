// ***********************************************************
// This example plugins/index.js can be used to load plugins
//
// You can change the location of this file or turn off loading
// the plugins file with the 'pluginsFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/plugins-guide
// ***********************************************************

require("dotenv").config();
module.exports = (on, config) => {
  "use strict";

  config.baseUrl = "http://127.0.0.1:4000";
  config.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  config.env.USER1_PASSWORD = process.env.USER1_PASSWORD;

  return config;
};
