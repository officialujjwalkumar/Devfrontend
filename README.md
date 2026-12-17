# Devfrontend

A small React front end that takes a word, gets its Devanagari form from a back-end API, and shows a 4-digit and a 6-digit PIN made from it, each with a copy button.

## Stack

- React (hooks)
- Formik for the input form
- lucide-react icons

## How it works

`src/App.js` posts the word as JSON to the PIN API and shows the returned Devanagari word and both PINs. The API URL is set at the top of `App.js` (`API_URL`).

## Use

Drop `src/App.js` into any React app (Create React App or Vite) and install the dependencies:

```sh
npm install formik lucide-react
```
