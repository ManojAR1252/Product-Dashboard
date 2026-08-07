import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currentTime',
  standalone: true,
  pure: false
})
export class CurrentTimePipe implements PipeTransform {

  transform(value: any): string {
    return new Date().toLocaleTimeString();
  }

}