import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { updateTaskSchema } from '@/lib/validations/task'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const task = await prisma.task.findUnique({
      where: { id: params.id },
    })

    if (!task) {
      return NextResponse.json({ error: '任务不存在' }, { status: 404 })
    }

    return NextResponse.json(task)
  } catch (error) {
    console.error('获取任务失败:', error)
    return NextResponse.json({ error: '获取任务失败' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const validatedData = updateTaskSchema.parse(body)

    const task = await prisma.task.update({
      where: { id: params.id },
      data: validatedData,
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('更新任务失败:', error)
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: '数据验证失败' }, { status: 400 })
    }
    return NextResponse.json({ error: '更新任务失败' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.task.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('删除任务失败:', error)
    return NextResponse.json({ error: '删除任务失败' }, { status: 500 })
  }
}
