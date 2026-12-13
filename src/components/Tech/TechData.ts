import react_logo from '../../../public/Assets/Img/tech_Logo/reactJs_logo.png';
import TS_logo from '../../../public/Assets/Img/tech_Logo/TS_logo.png';
import css_logo from '../../../public/Assets/Img/tech_Logo/css_logo.png';
import html_logo from '../../../public/Assets/Img/tech_Logo/html_logo.png';
import js_logo from '../../../public/Assets/Img/tech_Logo/js_logo.png';
import sass_logo from '../../../public/Assets/Img/tech_Logo/sass_logo.png';
import nest_logo from '../../../public/Assets/Img/tech_Logo/nest_logo.png';
import nextJs_logo from '../../../public/Assets/Img/tech_Logo/nextJs3.png';
import node_logo from '../../../public/Assets/Img/tech_Logo/node_icon.png';
import bootstrap_logo from '../../../public/Assets/Img/tech_Logo/bootstrap_logo.png';
import mui_logo from '../../../public/Assets/Img/tech_Logo/mui_logo.png';
import kore_logo from '../../../public/Assets/Img/tech_Logo/korelogo.png';
import angular_logo from '../../../public/Assets/Img/tech_Logo/angular_logo.png';
import vite_logo from '../../../public/Assets/Img/tech_Logo/vite.svg';
import react_router_logo from '../../../public/Assets/Img/tech_Logo/reactrouter.svg';
import go_logo from '../../../public/Assets/Img/tech_Logo/go.svg';
import grpc_logo from '../../../public/Assets/Img/tech_Logo/grpc.svg';
import apollo_logo from '../../../public/Assets/Img/tech_Logo/apollographql.svg';
import redux_logo from '../../../public/Assets/Img/tech_Logo/redux.svg';
import mysql_logo from '../../../public/Assets/Img/tech_Logo/mysql.svg';
import figma_logo from '../../../public/Assets/Img/tech_Logo/figma.svg';
import python_logo from '../../../public/Assets/Img/tech_Logo/python.svg';
import java_logo from '../../../public/Assets/Img/tech_Logo/java.svg';
import aws_logo from '../../../public/Assets/Img/tech_Logo/aws.svg';
import postgresql_logo from '../../../public/Assets/Img/tech_Logo/postgresql.svg';
import mongodb_logo from '../../../public/Assets/Img/tech_Logo/mongodb.svg';
import type { ITechData } from '../../shared/Interfaces/interfaces';
import './Tech.css';

export const TechData: ITechData[] = [
  { name: 'ReactJS', logo: react_logo, url: 'https://react.dev/' },
  { name: 'Angular', logo: angular_logo, url: 'https://angular.dev/' },
  { name: 'NEXT.JS', logo: nextJs_logo, url: 'https://nextjs.org/' },
  { name: 'TypeScript', logo: TS_logo, url: 'https://www.typescriptlang.org/' },
  {
    name: 'JavaScript',
    logo: js_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    name: 'HTML5',
    logo: html_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  {
    name: 'CSS3',
    logo: css_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  { name: 'NestJS', logo: nest_logo, url: 'https://nestjs.com/' },
  { name: 'Node', logo: node_logo, url: 'https://nodejs.org/' },
  { name: 'SASS', logo: sass_logo, url: 'https://sass-lang.com/' },
  { name: 'Material UI', logo: mui_logo, url: 'https://mui.com/' },
  { name: 'BootStrap', logo: bootstrap_logo, url: 'https://getbootstrap.com/' },
  { name: 'Kore.AI', logo: kore_logo, url: 'https://kore.ai/' },
  { name: 'Vite', logo: vite_logo, url: 'https://vite.dev/' },
  {
    name: 'React Router',
    logo: react_router_logo,
    url: 'https://reactrouter.com/',
  },
  { name: 'Golang', logo: go_logo, url: 'https://go.dev/' },
  { name: 'gRPC', logo: grpc_logo, url: 'https://grpc.io/' },
  {
    name: 'Apollo Client',
    logo: apollo_logo,
    url: 'https://www.apollographql.com/docs/react/',
  },
  { name: 'Redux', logo: redux_logo, url: 'https://redux.js.org/' },
  { name: 'MySQL', logo: mysql_logo, url: 'https://www.mysql.com/' },
  { name: 'Figma', logo: figma_logo, url: 'https://www.figma.com/' },
  { name: 'IVR', logo: kore_logo, url: 'https://kore.ai/' },
  { name: 'Python', logo: python_logo, url: 'https://www.python.org/' },
  { name: 'Java', logo: java_logo, url: 'https://www.java.com/' },
  { name: 'AWS', logo: aws_logo, url: 'https://aws.amazon.com/' },
  { name: 'PostgreSQL', logo: postgresql_logo, url: 'https://www.postgresql.org/' },
  { name: 'MongoDB', logo: mongodb_logo, url: 'https://www.mongodb.com/' },
  { name: 'Zustand', url: 'https://zustand.docs.pmnd.rs/' },
  { name: 'Kore.AI XO Platform', logo: kore_logo, url: 'https://kore.ai/' },
  { name: 'Kore.AI Smart Assist', logo: kore_logo, url: 'https://kore.ai/' },
  { name: 'Kore.AI Bank Assist', logo: kore_logo, url: 'https://kore.ai/' },
];

export const TECHNOLOGIES = {
  REACT: { name: 'ReactJS', logo: react_logo, url: 'https://react.dev/' },
  ANGULAR: { name: 'Angular', logo: angular_logo, url: 'https://angular.dev/' },
  NEXT: { name: 'NEXT.JS', logo: nextJs_logo, url: 'https://nextjs.org/' },
  TYPESCRIPT: {
    name: 'TypeScript',
    logo: TS_logo,
    url: 'https://www.typescriptlang.org/',
  },
  JAVASCRIPT: {
    name: 'JavaScript',
    logo: js_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  HTML5: {
    name: 'HTML5',
    logo: html_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  CSS3: {
    name: 'CSS3',
    logo: css_logo,
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  NESTJS: { name: 'NestJS', logo: nest_logo, url: 'https://nestjs.com/' },
  NODE: { name: 'Node', logo: node_logo, url: 'https://nodejs.org/' },
  SASS: { name: 'SASS', logo: sass_logo, url: 'https://sass-lang.com/' },
  MUI: { name: 'Material UI', logo: mui_logo, url: 'https://mui.com/' },
  BOOTSTRAP: {
    name: 'BootStrap',
    logo: bootstrap_logo,
    url: 'https://getbootstrap.com/',
  },
  KOREAI: { name: 'Kore.AI', logo: kore_logo, url: 'https://kore.ai/' },
};
