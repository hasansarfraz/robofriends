import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Appnew from './containers/Appnew';
// import Card from './Card';
import reportWebVitals from './reportWebVitals';
import 'tachyons';
// import { robots } from './robots'

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   // <React.StrictMode>
//   //   {/*<h1> Hello World </h1>*/}
//   // </React.StrictMode>
//   <Hello greeting = {'Hello ' + 'React Ninja'}/>
// );

// ReactDOM.render(<Card />, document.getElementById('root'));

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Appnew />
   );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
