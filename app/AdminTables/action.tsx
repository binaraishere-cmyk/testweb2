'use server'

import { prisma } from '@/app/lib/prisma'





export async function getUsers() {
    const users = await prisma.user.findMany({
        orderBy: {
            id: 'desc' 
        }
    })
    return users
}


