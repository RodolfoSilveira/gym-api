import fastify from 'fastify'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/prisma/client'

export const app = fastify()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

prisma.user.create({
  data: {
    name: 'Rodolfo Silveira',
    email: 'rodolfo360tisilveira@gmail.com',
  },
})
