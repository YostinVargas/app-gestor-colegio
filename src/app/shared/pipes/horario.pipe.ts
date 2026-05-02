import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatearHorario',
  standalone: true
})
export class FormatearHorarioPipe implements PipeTransform {
  transform(value: string): string {
    if (!value || value === '-') {
      return '-';
    }

    // Si el valor contiene " - " (materia - profesor)
    if (value.includes(' - ')) {
      const [materia, profesor] = value.split(' - ');
      return `<strong>${materia}</strong><br><small class="text-muted">${profesor}</small>`;
    }

    return value;
  }
}

@Pipe({
  name: 'extraerMateria',
  standalone: true
})
export class ExtraerMateriaPipe implements PipeTransform {
  transform(value: string): string {
    if (!value || value === '-') {
      return '-';
    }

    if (value.includes(' - ')) {
      return value.split(' - ')[0];
    }

    return value;
  }
}

@Pipe({
  name: 'extraerProfesor',
  standalone: true
})
export class ExtraerProfesorPipe implements PipeTransform {
  transform(value: string): string {
    if (!value || value === '-') {
      return '-';
    }

    if (value.includes(' - ')) {
      return value.split(' - ')[1];
    }

    return value;
  }
}
