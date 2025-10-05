import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const ratingDtoSchema = z.object({
  rating: z
    .number()
    .min(0, 'rating between 00.00 - 10.00')
    .max(10, 'rating between 0.00 - 10.00'),
  comment: z.string().optional(),
});

export class RatingDto extends createZodDto(ratingDtoSchema) {}