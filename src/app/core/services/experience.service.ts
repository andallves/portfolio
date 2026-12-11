import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Experience } from '@core/models/entities/trajectory';
import { experiencesData } from '@core/data/experiences';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  private readonly experiences$: Observable<Experience[]> = of(experiencesData);

  get experiences(): Observable<Experience[]> {
    return this.experiences$;
  }
}
