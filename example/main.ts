import { TawtApplication } from 'tawt';
import { Wrapper } from './wrapper.ts';

const app = new TawtApplication();
app.add(new Wrapper());
app.mount();
