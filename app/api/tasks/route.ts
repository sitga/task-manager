import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { createTaskSchema } from '@/lib/validations/task'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    const where: any = {}
    if (status && status !== 'ALL') {
      where.status = status
    }
    if (priority && priority !== 'ALL') {
      where.priority = priority
    }

    const tasks = await prisma.task.findMany({
      where,
      orderBy: {
        [sortBy]: sortOrder,
      },
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('获取任务失败:', error)
    return NextResponse.json({ error: '获取任务失败' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = createTaskSchema.parse(body)

    const task = await prisma.task.create({
      data: {
        title: validatedData.title,
        description: validatedData.description || '',
        status: validatedData.status || 'PENDING',
        priority: validatedData.priority || 'MEDIUM',
      },
    })

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('创建任务失败:', error)
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: '数据验证失败', details: error }, { status: 400 })
    }
    return NextResponse.json({ error: '创建任务失败' }, { status: 500 })
  }
}
