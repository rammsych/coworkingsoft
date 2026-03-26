'use server';

import { BookingStatus, RoomStatus } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { sendBookingCreatedEmail } from '@/lib/mailer';
import { prisma } from '@/lib/prisma';
import { bookingSchema, customerSchema, roomSchema } from '@/lib/validations';

async function requireAdmin() {
  const session = await auth();

  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('No autorizado');
  }

  return session.user;
}

function parseAmenities(raw: string | undefined) {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function createRoom(formData: FormData) {
  await requireAdmin();

  const parsed = roomSchema.parse({
    name: formData.get('name'),
    location: formData.get('location'),
    description: formData.get('description'),
    capacity: formData.get('capacity'),
    hourlyRate: formData.get('hourlyRate'),
    amenities: formData.get('amenities'),
    imageUrl: formData.get('imageUrl'),
    status: formData.get('status') || RoomStatus.AVAILABLE
  });

  await prisma.room.create({
    data: {
      name: parsed.name,
      location: parsed.location || null,
      description: parsed.description || null,
      capacity: parsed.capacity,
      hourlyRate: parsed.hourlyRate,
      amenities: parseAmenities(parsed.amenities),
      imageUrl: parsed.imageUrl || null,
      status: parsed.status,
      isActive: parsed.status !== RoomStatus.DISABLED
    }
  });

  revalidatePath('/dashboard/rooms');
  redirect('/dashboard/rooms');
}

export async function updateRoom(roomId: string, formData: FormData) {
  await requireAdmin();

  const parsed = roomSchema.parse({
    name: formData.get('name'),
    location: formData.get('location'),
    description: formData.get('description'),
    capacity: formData.get('capacity'),
    hourlyRate: formData.get('hourlyRate'),
    amenities: formData.get('amenities'),
    imageUrl: formData.get('imageUrl'),
    status: formData.get('status') || RoomStatus.AVAILABLE
  });

  await prisma.room.update({
    where: { id: roomId },
    data: {
      name: parsed.name,
      location: parsed.location || null,
      description: parsed.description || null,
      capacity: parsed.capacity,
      hourlyRate: parsed.hourlyRate,
      amenities: parseAmenities(parsed.amenities),
      imageUrl: parsed.imageUrl || null,
      status: parsed.status,
      isActive: parsed.status !== RoomStatus.DISABLED
    }
  });

  revalidatePath('/dashboard/rooms');
  redirect('/dashboard/rooms');
}

export async function toggleRoomActive(roomId: string, enabled: boolean) {
  await requireAdmin();

  await prisma.room.update({
    where: { id: roomId },
    data: {
      isActive: enabled,
      status: enabled ? RoomStatus.AVAILABLE : RoomStatus.DISABLED
    }
  });

  revalidatePath('/dashboard/rooms');
}

export async function createCustomer(formData: FormData) {
  await requireAdmin();

  const parsed = customerSchema.parse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    company: formData.get('company'),
    documentId: formData.get('documentId'),
    notes: formData.get('notes')
  });

  await prisma.customer.create({
    data: {
      ...parsed,
      phone: parsed.phone || null,
      company: parsed.company || null,
      documentId: parsed.documentId || null,
      notes: parsed.notes || null
    }
  });

  revalidatePath('/dashboard/customers');
  redirect('/dashboard/customers');
}

export async function updateCustomer(customerId: string, formData: FormData) {
  await requireAdmin();

  const parsed = customerSchema.parse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    company: formData.get('company'),
    documentId: formData.get('documentId'),
    notes: formData.get('notes')
  });

  await prisma.customer.update({
    where: { id: customerId },
    data: {
      ...parsed,
      phone: parsed.phone || null,
      company: parsed.company || null,
      documentId: parsed.documentId || null,
      notes: parsed.notes || null
    }
  });

  revalidatePath('/dashboard/customers');
  redirect('/dashboard/customers');
}

export async function toggleCustomerActive(customerId: string, enabled: boolean) {
  await requireAdmin();

  await prisma.customer.update({
    where: { id: customerId },
    data: { isActive: enabled }
  });

  revalidatePath('/dashboard/customers');
}

export async function createBooking(formData: FormData) {
  const admin = await requireAdmin();

  const parsed = bookingSchema.parse({
    roomId: formData.get('roomId'),
    customerId: formData.get('customerId'),
    startAt: formData.get('startAt'),
    endAt: formData.get('endAt'),
    notes: formData.get('notes')
  });

  const startAt = new Date(parsed.startAt);
  const endAt = new Date(parsed.endAt);

  if (
    Number.isNaN(startAt.getTime()) ||
    Number.isNaN(endAt.getTime()) ||
    endAt <= startAt
  ) {
    throw new Error('Rango de fechas inválido');
  }

  const room = await prisma.room.findUnique({ where: { id: parsed.roomId } });
  const customer = await prisma.customer.findUnique({ where: { id: parsed.customerId } });

  if (!room || !room.isActive || room.status === RoomStatus.DISABLED) {
    throw new Error('La sala no está disponible');
  }

  if (!customer || !customer.isActive) {
    throw new Error('El cliente no está activo');
  }

  const overlap = await prisma.booking.findFirst({
    where: {
      roomId: parsed.roomId,
      status: BookingStatus.CONFIRMED,
      startAt: { lt: endAt },
      endAt: { gt: startAt }
    }
  });

  if (overlap) {
    throw new Error('Ya existe una reserva en ese rango horario');
  }

  const hours = Math.max((endAt.getTime() - startAt.getTime()) / 36e5, 1);
  const totalAmount = Number(room.hourlyRate) * hours;

  await prisma.booking.create({
    data: {
      roomId: parsed.roomId,
      customerId: parsed.customerId,
      startAt,
      endAt,
      notes: parsed.notes || null,
      totalAmount,
      createdById: admin.id
    }
  });

  await sendBookingCreatedEmail({
    customerEmail: customer.email,
    customerName: `${customer.firstName} ${customer.lastName}`,
    roomName: room.name,
    startAt: startAt.toLocaleString('es-CL'),
    endAt: endAt.toLocaleString('es-CL'),
    totalAmount: new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(totalAmount)
  });

  revalidatePath('/dashboard/bookings');
  redirect('/dashboard/bookings');
}

export async function cancelBooking(bookingId: string) {
  await requireAdmin();

  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: BookingStatus.CANCELLED }
  });

  revalidatePath('/dashboard/bookings');
}
