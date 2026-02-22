'use server'

import { prisma } from '@/app/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function addUser(formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string

    
    await prisma.user.create({
        data: {
            name: name,
            email: email,
        },
    })

    
    revalidatePath('/')
}


export async function getUsers() {
    const users = await prisma.user.findMany({
        orderBy: {
            id: 'desc' 
        }
    })
    return users
}


export async function addProduct(formData: FormData) {
    const product_name = formData.get('product_name') as string
    const price = formData.get('price') as string

    
    await prisma.products.create({
        data: {
            product_name: product_name,
            price: price,
        },
    })

    
    revalidatePath('/')
}


export async function getProducts() {
    const products = await prisma.products.findMany({
        orderBy: {
            product_id: 'desc' 
        }
    })
    return products

}

