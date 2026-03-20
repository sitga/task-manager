import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const totalTasks = await prisma.task.count()
    const completedTasks = await prisma.task.count({
      where: { status: 'COMPLETED' },
    })
    const pendingTasks = await prisma.task.count({
      where: { status: 'PENDING' },
    })
    const inProgressTasks = await prisma.task.count({
      where: { status: 'IN_PROGRESS' },
    })

    const highPriorityTasks = await prisma.task.count({
      where: { priority: 'HIGH' },
    })
    const mediumPriorityTasks = await prisma.task.count({
      where: { priority: 'MEDIUM' },
    })
    const lowPriorityTasks = await prisma.task.count({
      where: { priority: 'LOW' },
    })

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const todayTasks = await prisma.task.count({
      where: {
        createdAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    })

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    return NextResponse.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      highPriorityTasks,
      mediumPriorityTasks,
      lowPriorityTasks,
      todayTasks,
      completionRate,
    })
  } catch (error) {
    console.error('获取统计失败:', error)
    return NextResponse.json({ error: '获取统计失败' }, { status: 500 })
  }
}
