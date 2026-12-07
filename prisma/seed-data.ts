import * as argon2 from 'argon2';
import { PrismaClient } from '@prisma/client';

export interface SeedUser {
  email: string;
  name: string;
  role: 'admin' | 'customer';
  passwordRaw: string;
}

export interface SeedResourceSchedule {
  weekday: number;
  opensAt: string;
  closesAt: string;
}

export interface SeedResourceBlackout {
  startsAt: Date;
  endsAt: Date;
  reason: string;
}

export interface SeedResource {
  id: string;
  name: string;
  description: string;
  type: string;
  capacity: number;
  city: string;
  timezone: string;
  pricePerHour: number;
  archivedAt: Date | null;
  schedules: SeedResourceSchedule[];
  blackouts: SeedResourceBlackout[];
}

export const SEED_USERS: SeedUser[] = [
  {
    email: 'admin@reserva.com',
    name: 'System Admin',
    role: 'admin',
    passwordRaw: 'Admin123!',
  },
  {
    email: 'customer1@reserva.com',
    name: 'John Doe',
    role: 'customer',
    passwordRaw: 'User123!',
  },
  {
    email: 'customer2@reserva.com',
    name: 'Jane Smith',
    role: 'customer',
    passwordRaw: 'User123!',
  },
];

export const SEED_RESOURCES: SeedResource[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Kyiv Main Conference Room',
    description:
      'Spacious conference room equipped with 4K projector, whiteboard, and video conferencing.',
    type: 'room',
    capacity: 12,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 50000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [
      {
        startsAt: new Date(Date.now() + 14 * 24 * 3600 * 1000),
        endsAt: new Date(Date.now() + 14 * 24 * 3600 * 1000 + 9 * 3600 * 1000),
        reason: 'Scheduled HVAC Maintenance',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Podil Focus Desk 1',
    description:
      'Quiet dedicated desk with ergonomic chair, dual monitors, and high-speed fiber internet.',
    type: 'desk',
    capacity: 1,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 10000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'Pechersk Tennis Court 1',
    description: 'Outdoor clay court with night illumination and changing rooms.',
    type: 'court',
    capacity: 4,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 80000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '07:00',
      closesAt: '23:00',
    })),
    blackouts: [],
  },
  {
    id: '44444444-4444-4444-8444-444444444444',
    name: 'Lviv Meeting Room Glass',
    description:
      'Modern glass meeting room in central Lviv, ideal for team syncs and client presentations.',
    type: 'room',
    capacity: 6,
    city: 'Lviv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 35000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '19:00',
    })),
    blackouts: [],
  },
  {
    id: '55555555-5555-4555-8555-555555555555',
    name: 'Kyiv Night Lounge',
    description: 'Atmospheric evening lounge open overnight for late-night work or events.',
    type: 'room',
    capacity: 8,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 60000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '20:00',
      closesAt: '04:00',
    })),
    blackouts: [],
  },
  {
    id: '66666666-6666-4666-8666-666666666666',
    name: 'Archived Workshop Room',
    description: 'Old workshop space no longer available for booking.',
    type: 'room',
    capacity: 20,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 60000,
    archivedAt: new Date('2025-01-01T00:00:00.000Z'),
    schedules: [],
    blackouts: [],
  },
  {
    id: '77777777-7777-4777-8777-777777777777',
    name: 'Odesa Seaside Coworking Desk 1',
    description: 'Bright ocean-view desk with fast Wi-Fi and standing desk options.',
    type: 'desk',
    capacity: 1,
    city: 'Odesa',
    timezone: 'Europe/Kyiv',
    pricePerHour: 12000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '20:00',
    })),
    blackouts: [],
  },
  {
    id: '88888888-8888-4888-8888-888888888888',
    name: 'Kharkiv Innovation Hub Conference Room',
    description: 'Large tech conference facility with stage and streaming hardware.',
    type: 'room',
    capacity: 30,
    city: 'Kharkiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 90000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [],
  },
  {
    id: '99999999-9999-4999-8999-999999999999',
    name: 'Dnipro Riverside Boardroom',
    description: 'Executive boardroom overlooking the Dnipro river with private balcony.',
    type: 'room',
    capacity: 10,
    city: 'Dnipro',
    timezone: 'Europe/Kyiv',
    pricePerHour: 55000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [],
  },
  {
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    name: 'Lviv Old Town Desk Alpha',
    description: 'Cozy hot desk in historic cobblestone street building.',
    type: 'desk',
    capacity: 1,
    city: 'Lviv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 9000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '21:00',
    })),
    blackouts: [],
  },
  {
    id: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    name: 'Kyiv Olympic Tennis Court 2',
    description: 'Professional hard court near central stadium.',
    type: 'court',
    capacity: 4,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 75000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '07:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: 'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    name: 'Odesa Maritime Meeting Room',
    description: 'Nautical-themed compact meeting room for project reviews.',
    type: 'room',
    capacity: 5,
    city: 'Odesa',
    timezone: 'Europe/Kyiv',
    pricePerHour: 30000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '10:00',
      closesAt: '19:00',
    })),
    blackouts: [],
  },
  {
    id: 'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    name: 'Kharkiv Freedom Square Desk 2',
    description: 'Bright desk with panoramic view of Freedom Square.',
    type: 'desk',
    capacity: 1,
    city: 'Kharkiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 8000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '20:00',
    })),
    blackouts: [],
  },
  {
    id: 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    name: 'Dnipro Meteorites Court',
    description: 'Indoor multi-sport court for basketball and badminton.',
    type: 'court',
    capacity: 10,
    city: 'Dnipro',
    timezone: 'Europe/Kyiv',
    pricePerHour: 65000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: 'ffffffff-ffff-4fff-8fff-ffffffffffff',
    name: 'Kyiv Podil Creative Studio',
    description: 'Open creative space for design workshops and brainstorming.',
    type: 'room',
    capacity: 15,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 45000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '21:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000001',
    name: 'Lviv High Castle Meeting Room',
    description: 'Hilltop quiet room with inspiring natural views.',
    type: 'room',
    capacity: 8,
    city: 'Lviv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 40000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    name: 'Odesa Arcadia Tennis Court',
    description: 'Resort area outdoor tennis court.',
    type: 'court',
    capacity: 4,
    city: 'Odesa',
    timezone: 'Europe/Kyiv',
    pricePerHour: 85000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '07:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000003',
    name: 'Kyiv Holosiivskyi Forest Desk 3',
    description: 'Eco-friendly workspace surrounded by pine trees.',
    type: 'desk',
    capacity: 1,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 11000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '20:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000004',
    name: 'Kharkiv Saltivka Room B',
    description: 'Functional neighborhood meeting hub.',
    type: 'room',
    capacity: 10,
    city: 'Kharkiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 25000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '19:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000005',
    name: 'Dnipro Central Coworking Desk 4',
    description: 'High-speed internet desk in city center office.',
    type: 'desk',
    capacity: 1,
    city: 'Dnipro',
    timezone: 'Europe/Kyiv',
    pricePerHour: 9500,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000006',
    name: 'Lviv Rynok Square Balcony Room',
    description: 'Historic room with balcony overlooking Rynok square.',
    type: 'room',
    capacity: 12,
    city: 'Lviv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 60000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '21:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000007',
    name: 'Kyiv Maidan Executive Suite',
    description: 'Luxury executive suite with premium leather seating.',
    type: 'room',
    capacity: 10,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 70000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000008',
    name: 'Odesa Deribasovskaya Desk 5',
    description: 'Cozy desk right in the heart of Deribasovskaya street.',
    type: 'desk',
    capacity: 1,
    city: 'Odesa',
    timezone: 'Europe/Kyiv',
    pricePerHour: 10500,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '22:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000009',
    name: 'Kyiv Zoo View Conference Room',
    description: 'Quiet room with green views near Kyiv Zoo.',
    type: 'room',
    capacity: 14,
    city: 'Kyiv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 48000,
    archivedAt: null,
    schedules: [1, 2, 3, 4, 5].map((weekday) => ({
      weekday,
      opensAt: '09:00',
      closesAt: '18:00',
    })),
    blackouts: [],
  },
  {
    id: '10000000-0000-4000-8000-000000000010',
    name: 'Lviv Stryiskyi Park Court',
    description: 'Open-air sports court in scenic Stryiskyi park.',
    type: 'court',
    capacity: 6,
    city: 'Lviv',
    timezone: 'Europe/Kyiv',
    pricePerHour: 50000,
    archivedAt: null,
    schedules: [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
      weekday,
      opensAt: '08:00',
      closesAt: '21:00',
    })),
    blackouts: [],
  },
];

export async function seed(prisma: PrismaClient): Promise<void> {
  for (const user of SEED_USERS) {
    const passwordHash = await argon2.hash(user.passwordRaw, { type: argon2.argon2id });
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        role: user.role,
        passwordHash,
      },
      create: {
        email: user.email,
        name: user.name,
        role: user.role,
        passwordHash,
      },
    });
  }

  for (const res of SEED_RESOURCES) {
    await prisma.resource.upsert({
      where: { id: res.id },
      update: {
        name: res.name,
        description: res.description,
        type: res.type,
        capacity: res.capacity,
        city: res.city,
        timezone: res.timezone,
        pricePerHour: res.pricePerHour,
        archivedAt: res.archivedAt,
      },
      create: {
        id: res.id,
        name: res.name,
        description: res.description,
        type: res.type,
        capacity: res.capacity,
        city: res.city,
        timezone: res.timezone,
        pricePerHour: res.pricePerHour,
        archivedAt: res.archivedAt,
      },
    });

    await prisma.resourceSchedule.deleteMany({
      where: { resourceId: res.id },
    });

    if (res.schedules.length > 0) {
      await prisma.resourceSchedule.createMany({
        data: res.schedules.map((s) => ({
          resourceId: res.id,
          weekday: s.weekday,
          opensAt: s.opensAt,
          closesAt: s.closesAt,
        })),
      });
    }

    await prisma.resourceBlackout.deleteMany({
      where: { resourceId: res.id },
    });

    if (res.blackouts.length > 0) {
      await prisma.resourceBlackout.createMany({
        data: res.blackouts.map((b) => ({
          resourceId: res.id,
          startsAt: b.startsAt,
          endsAt: b.endsAt,
          reason: b.reason,
        })),
      });
    }
  }
}
