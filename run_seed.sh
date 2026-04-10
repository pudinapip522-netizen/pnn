#!/bin/bash
export DATABASE_URL="file:./dev.db"
npx tsx prisma/seed.ts
