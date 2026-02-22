'use server'

import { prisma } from '@/app/lib/prisma'






export const getProducts = () =>
  prisma.products.findMany({ orderBy: { product_id: "desc" } })

