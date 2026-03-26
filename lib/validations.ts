import { RoomStatus } from '@prisma/client';
import { z } from 'zod';

export const roomSchema = z.object({
  name: z.string().min(2, 'El nombre es obligatorio'),
  location: z.string().optional(),
  description: z.string().optional(),
  capacity: z.coerce.number().int().min(1, 'La capacidad debe ser mayor a 0'),
  hourlyRate: z.coerce.number().min(1, 'La tarifa debe ser mayor a 0'),
  amenities: z.string().optional(),
  imageUrl: z.string().url('La URL de imagen no es válida').optional().or(z.literal('')),
  status: z.nativeEnum(RoomStatus)
});

export const customerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  documentId: z.string().optional(),
  notes: z.string().optional()
});

export const bookingSchema = z.object({
  roomId: z.string().min(1),
  customerId: z.string().min(1),
  startAt: z.string().min(1),
  endAt: z.string().min(1),
  notes: z.string().optional()
});
