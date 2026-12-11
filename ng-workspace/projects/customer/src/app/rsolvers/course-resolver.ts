import { ResolveFn } from '@angular/router';
import { ICourse } from '../model/course.model';
import { inject } from '@angular/core';
import { CourseService } from '../courses/services/course';

export const courseResolver: ResolveFn<ICourse> = (route, state) => {
  const service = inject(CourseService);

  const courseId = route.paramMap.get('courseId');
  return service.fetch(courseId!);
};
