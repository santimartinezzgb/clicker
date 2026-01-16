import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './aplicacion/aplicacion.config';
import { Aplicacion } from './aplicacion/aplicacion';

bootstrapApplication(Aplicacion, appConfig)
  .catch((err) => console.error(err));
