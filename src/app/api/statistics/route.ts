import { NextResponse } from 'next/server';
import { TaskService } from '@/services/taskService';

export async function GET() {
  try {
    const statistics = await TaskService.getStatistics();
    return NextResponse.json(statistics);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}