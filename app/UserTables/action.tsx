'use server'

import { prisma } from '@/app/lib/prisma'
import { revalidatePath } from 'next/cache'





export async function getProducts() {
    const products = await prisma.products.findMany({
        orderBy: {
            product_id: 'desc' 
        }
    })
    return products

    revalidatePath('/')
}


